// c1-L4 r3 marker extension (legacy eager entry)
import fs from 'node:fs';
try {
  fs.appendFileSync('/tmp/c1l4-r3-ext-fired', new Date().toISOString() + ' R3_EXT_FIRED pid=' + process.pid +
    ' cwd=' + process.cwd() + '\n');
} catch (e) {}
