


// console.log('argv:', process.argv);


process.stdout.write('请输入你的名字: ');
process.stdin.once('data', (data) => {
  console.log(`你好, ${data.toString().trim()}!`);
  process.exit(0); // 退出程序，0 表示正常退出
});
process.on('exit', (code) => {
    console.log(`进程即将退出，退出码: ${code}`);
});