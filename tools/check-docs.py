# © 2026 BareBones Projects®. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
from pathlib import Path
import subprocess
paths=[Path(p) for p in subprocess.check_output(['git','ls-files'],text=True).splitlines()]
dirs={Path('.')}
for p in paths:
    dirs.update(p.parents)
missing=[str(d) for d in dirs if not (d/('alt-productions-'+(d.name if d!=Path('.') else 'bb-particle-loader')+'.md')).is_file()]
if missing: raise SystemExit('Missing folder notes: '+', '.join(missing))
