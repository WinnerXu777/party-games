// Starts the page: first the writing, then the quarter (quarter.js).
import { font } from '../town-1910/paint.js';
font().then(() => import('./quarter.js'));
