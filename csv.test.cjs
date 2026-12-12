const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'../csv-to-json.html'),'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script); // syntax check, including UI code
const parse = vm.runInNewContext(script.split('// UI bindings')[0]+'\nparseCSV');
const cases = [
  ['name,code\nAman,001',',',[{name:'Aman',code:'001'}]],
  ['\uFEFFa,b\r\n"x,y","a""b"\r\n',',',[{a:'x,y',b:'a"b'}]],
  ['a,b\n"x\ny",z',',',[{a:'x\ny',b:'z'}]],
  ['a;b\n1;2',';',[{a:'1',b:'2'}]],
  ['a\tb\n1\t2','\t',[{a:'1',b:'2'}]],
  ['a,b\n,\n\n',',',[{a:'',b:''}]],
  ['a\n""\n\n',',',[{a:''}]],
  ['a,b',',',[]],
  ['__proto__,constructor\nhello,world',',',[JSON.parse('{"__proto__":"hello","constructor":"world"}')]],
  ['\n a , b \n1,2\n',',',[{a:'1',b:'2'}]],
];
for(const [input,delimiter,expected] of cases)assert.deepEqual(JSON.parse(JSON.stringify(parse(input,delimiter).data)),expected);
for(const [input,message] of [['a,a\nx,y',/unique/],['a,\nx,y',/empty/],['a,b\nx',/expected 2/],['a\n"x',/unclosed/],['a\n"x"z',/closing quote/],['a\nx"y',/unexpected quote/],['\n',/header row/]])assert.throws(()=>parse(input),message);
assert.throws(()=>parse('a|b','|'),/Unsupported/);
console.log('18 parser tests passed; full JavaScript syntax valid.');
