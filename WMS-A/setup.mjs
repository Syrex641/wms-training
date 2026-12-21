import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const repos = [
  ['backend', 'xincheng-wms-java-course', ['pom.xml','jeecg-module-wms','db']],
  ['frontend', 'xingchen-wms-vue-course', ['package.json','pnpm-lock.yaml','src']],
];
function run(command, args) {
  const r = spawnSync(command, args, {encoding:'utf8', shell:process.platform === 'win32'});
  console.log(command, r.status === 0 ? (r.stdout || r.stderr).split('\n')[0] || 'OK' : '检查失败');
  if (r.status !== 0) process.exitCode = 1;
}
console.log('Node', process.version);
for (const name of ['git','java','mvn','pnpm']) run(name,[name === 'java' ? '-version' : '--version']);
for (const [dir, repo, files] of repos) {
  if (process.argv.includes('--clone') && !existsSync(dir))
    run('git', ['clone', 'https://gitee.com/xingchenwmsv1/' + repo + '.git', dir]);
  for (const file of files) {
    const path = join(dir,file), ok = existsSync(path);
    console.log(ok ? 'OK' : '缺少', path);
    if (!ok) process.exitCode = 1;
  }
}
