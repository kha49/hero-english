import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import NumbersQuiz from '../pages/NumbersQuiz';
import AnimalsQuiz from '../pages/AnimalsQuiz';
import ObjectsQuiz from '../pages/ObjectsQuiz';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
    },
    {
        path: '/numbers',
        element: <NumbersQuiz />,
    },
    {
        path: '/animals',
        element: <AnimalsQuiz />,
    },
    {
        path: '/objects',
        element: <ObjectsQuiz />,
    },
]);

export default router;

