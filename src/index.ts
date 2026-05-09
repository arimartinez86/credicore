import { startApp } from './app';

startApp().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
