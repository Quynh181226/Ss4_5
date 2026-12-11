// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isValidDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function add(args) {
  let due = null;
  let titleArgs = args;
  if (args[args.length - 1] === '--han') {
    fail('Thiếu ngày sau --han.');
  }
  if (args.length >= 2 && args[args.length - 2] === '--han') {
    due = args[args.length - 1];
    if (!isValidDate(due)) fail(`Ngày không hợp lệ: "${due}".`);
    titleArgs = args.slice(0, -2);
  }
  const title = titleArgs.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due !== null) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}${due ? ` (hạn ${due})` : ''}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${t.due ? ` (hạn ${t.due})` : ''}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function todayString() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function due(args) {
  const target = args[0] === undefined ? todayString() : args[0];
  if (!isValidDate(target)) fail(`Ngày không hợp lệ: "${target}".`);
  const data = load();
  const items = data.tasks
    .filter(t => !t.done && typeof t.due === 'string' && t.due <= target)
    .sort((a, b) => (a.due === b.due ? a.id - b.id : a.due.localeCompare(b.due)));
  if (items.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const t of items) {
    const overdue = t.due < target ? ', quá hạn' : '';
    console.log(`#${t.id} [ ] ${t.title} (hạn ${t.due}${overdue})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" [--han YYYY-MM-DD] | list | done <số> | due [YYYY-MM-DD]');
}
commands[command](args);
