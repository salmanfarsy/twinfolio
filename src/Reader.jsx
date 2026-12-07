import ReactMarkdown from 'react-markdown';
import { getChapter } from './getChapter';
import ChapterList from './ChapterList';
import Header from './Header';
import { useParams, useNavigate } from 'react-router';

const Reader = () => {
  const { storyId, partIdx, chapterIdx } = useParams();
  const navigate = useNavigate();

  // Convert URL string (e.g., "0") to a number; default to 0 if missing
  const chapter = Number(chapterIdx) || 0;

  const {
    text,
    storyTitle,
    partId,
    partTitle,
    partSubtitle,
    partEpigraph,
    chapterId,
    totalChapters,
    phase
  } = getChapter(storyId, partIdx, chapter);

  // Helper to update the URL (which automatically re-renders Reader with the new chapter)
  function goToChapter(newIdx) {
    navigate(`/${storyId}/${partIdx}/${newIdx}`);
  }

  function nextChapter() {
    if (chapter + 1 < totalChapters) {
      goToChapter(chapter + 1);
    } else {
      alert("Reached end of the part");
    }
  }

  function prevChapter() {
    if (chapter > 0) {
      goToChapter(chapter - 1);
    } else {
      alert("It's the first chapter");
    }
  }

  return (
    <div  className="reader">
      <Header />
      <h1>{storyTitle} {partId == 0 ? `` : `: Part - ${partId}`}</h1>
      <h2>{partTitle}</h2>
      <h3>{partSubtitle}</h3>
      <p style={{ whiteSpace: 'pre-line' }}>{partEpigraph}</p>
      <h4>{phase? "Phase " + phase  : ' '}</h4>
      <h4>Chapter - {chapterId}</h4>

      <ReactMarkdown>{text}</ReactMarkdown>

      <h4>Chapter - {chapterId}</h4>
      <button onClick={prevChapter}>Previous Chapter</button>
      <button onClick={nextChapter}>Next Chapter</button>
      <button onClick={() => goToChapter(0)}>Go Back To First Chapter</button>

      <ChapterList getChapterIdx={goToChapter} />
    </div>
  );
};

export default Reader;