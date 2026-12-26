"""Find top-level names in a project's shots.js / thumb.js that the kit already declares.
A clash makes the page fail to load ("renderScene is not a function") or silently overrides a kit helper.
Usage: python3 lint_names.py <project folder>   (build.py runs it before building; exit 1 on clash)"""
import json, os, re, sys

KIT = os.path.dirname(os.path.abspath(__file__))
ID = re.compile(r'[A-Za-z_$][A-Za-z0-9_$]*')

def top_level_names(src):
    """Names declared by const/let/var/function/class at depth 0, including comma lists and destructuring."""
    names, i, n, depth = {}, 0, len(src), 0
    in_decl, last = False, ''   # last = last significant char, to tell if a newline ends a declaration
    line = 1
    def skip_string(i, q):
        i += 1
        while i < n and src[i] != q:
            i += 2 if src[i] == '\\' else 1
        return i + 1
    def pattern_names(i):
        """Read a binding pattern at i; return (names, new index)."""
        found = []
        if src[i] in '{[':
            close = '}' if src[i] == '{' else ']'; d = 0; j = i
            while j < n:
                c = src[j]
                if c in '{[(': d += 1
                elif c in '}])':
                    d -= 1
                    if d == 0: break
                j += 1
            inner = src[i + 1:j]
            for part in re.split(r',(?![^{}\[\]]*[}\]])', inner):
                part = part.split('=')[0]
                part = part.split(':')[-1].strip().lstrip('.')
                m = ID.fullmatch(part.strip())
                if m: found.append(m.group())
            return found, j + 1
        m = ID.match(src, i)
        return ([m.group()] if m else []), (m.end() if m else i + 1)
    while i < n:
        c = src[i]
        if c == '\n':
            line += 1
            if in_decl and depth == 0 and (last == '' or last not in ',=+-*/?:&|('):
                in_decl = False
            i += 1; continue
        if c in ' \t\r': i += 1; continue
        if src.startswith('//', i):
            while i < n and src[i] != '\n': i += 1
            continue
        if src.startswith('/*', i):
            j = src.find('*/', i + 2); j = n if j < 0 else j + 2
            line += src.count('\n', i, j); i = j; continue
        if c in '\'"`':
            j = skip_string(i, c); line += src.count('\n', i, j); i = j; last = 'x'; continue
        if c in '{[(': depth += 1
        elif c in '}])': depth -= 1
        elif c == ';' and depth == 0: in_decl = False
        elif c == ',' and depth == 0 and in_decl:
            i += 1
            while i < n and src[i] in ' \t\r\n':
                line += src[i] == '\n'; i += 1
            got, i = pattern_names(i)
            for g in got: names.setdefault(g, line)
            last = ','; continue
        if depth == 0 and (c.isalpha() or c in '_$'):
            m = ID.match(src, i); word = m.group()
            if word in ('const', 'let', 'var') and last != '.':
                i = m.end()
                while i < n and src[i] in ' \t': i += 1
                got, i = pattern_names(i)
                for g in got: names.setdefault(g, line)
                in_decl, last = True, 'x'; continue
            if word in ('function', 'class') and last != '.':
                i = m.end()
                while i < n and src[i] in ' \t*': i += 1
                m2 = ID.match(src, i)
                if m2: names.setdefault(m2.group(), line); i = m2.end()
                last = 'x'; continue
            i = m.end(); last = 'x'; continue
        last = c; i += 1
    return names

def kit_names(drama=False, style='d'):
    """Top-level names of the web/*.js files the page really loads. Skipped: the project's own film/thumb/subs, art-d.js (same names as art.js),
    c-film-mau.js (a starter film.js template, not a library) and c.js unless the video uses style c."""
    out = {}
    for f in sorted(os.listdir(f'{KIT}/web')):
        if not f.endswith('.js') or f in ('film.js', 'thumb.js', 'subs.js', 'art-d.js', 'c-film-mau.js') or (f in ('drama.js', 'rail.js') and not drama) or (f == 'c.js' and style != 'c'):
            continue
        for k in top_level_names(open(f'{KIT}/web/{f}', encoding='utf-8').read()):
            out.setdefault(k, f)
    return out

def check(folder):
    cfg = json.load(open(f'{folder}/video.json', encoding='utf-8')) if os.path.exists(f'{folder}/video.json') else {}
    kit, bad = kit_names(cfg.get('drama', False), cfg.get('style', 'd')), []
    for f in ('shots.js', 'thumb.js'):
        p = f'{folder}/work/{f}'
        if os.path.exists(p):
            for name, line in top_level_names(open(p, encoding='utf-8').read()).items():
                if name in kit: bad.append((f, line, name, kit[name]))
    return bad

if __name__ == '__main__':
    bad = check(os.path.abspath(sys.argv[1]))
    for f, line, name, where in bad:
        print(f'TRÙNG TÊN: work/{f}:{line} khai báo "{name}" nhưng kit đã có trong web/{where}. Đổi tên (ví dụ {name}X).')
    if bad: sys.exit(1)
    print('Không có tên nào trùng với kit.')
