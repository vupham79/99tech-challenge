import { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import routes from 'virtual:generated-pages-react';
import { ToastContainer } from 'react-toastify';

function App() {
  const element = useRoutes(routes);

  return (
    <Suspense fallback={<div>Loading…</div>}>
      {element}
      <ToastContainer />
    </Suspense>
  );
}

export default App;
