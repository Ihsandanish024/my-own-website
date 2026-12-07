import Approutes from "./routes/Approutes";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <Approutes />
    </LanguageProvider>
  );
}

export default App;
