import { createBrowserRouter } from 'react-router-dom';
import NumbersQuiz from '../pages/NumbersQuiz';

const router = createBrowserRouter([
    {
        path: '/',
        element: <NumbersQuiz />,
    },
]);

export default router;

