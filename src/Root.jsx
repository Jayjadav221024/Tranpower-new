import App from './App';
import AnalyticsTracker from './components/common/AnalyticsTracker';
import { InitialData } from './lib/initialData';

/* Everything inside the router. Shared by the browser (main.jsx) and the build
   (entry-server.jsx), which must produce exactly the same page. */
export default function Root({ data = null }) {
  return (
    <InitialData.Provider value={data}>
      <AnalyticsTracker />
      <App />
    </InitialData.Provider>
  );
}
