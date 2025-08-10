import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Chorus from "./IndilaLuvStory/Chorus";
import Challenges from './IndilaLuvStory/Challenges';
import Authentication from './Authentication/Authentication';
import Events from './IndilaLuvStory/Events';
import MarkdownEditorWithPreview from './Components/DescriptionEditor/MarkdownEditorWithPreview';

export default function App() {
  return (
    <Router>
      <div className="absolute top-0 left-0 w-full h-screen bg-white">
        <Routes>
          <Route path="/arena/:arenaId" element={<Chorus />} />
          <Route path='/' element={<Events />}/>
          <Route path="/challenges/:eventName" element={<Challenges />} />
          <Route path="/auth" element={<Authentication />} />
          <Route path='/editor' element={<MarkdownEditorWithPreview />} />
        </Routes>
      </div>
    </Router>
  );
}
