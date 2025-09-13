module.exports = {
  USERNAME: process.env.TEST_USER || 'Test2508',
  PASSWORD: process.env.TEST_PASS || 'Thursday@25',
  brand: 'Lamborghini',
  model: 'Diablo',
  invalidPasswords: ['abc123', 'Thursday25', 'THURSDAY25', 'thu@25', 'Abc12'],
  unique: () => Math.random().toString(36).slice(2, 8),
};