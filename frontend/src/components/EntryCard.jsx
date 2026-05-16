import { deleteEntry } from '../fetch-helpers';

const EntryCard = ({ id, title, date, mood, content, loadEntries }) => {
  const handleDelete = async () => {
    const { data } = await deleteEntry(id);
    await loadEntries();
    return data;
  };

  return (
    <li className="entry-card">
      <div className="entry-card-header">
        <span className="entry-card-title">{ title }</span>
        <span className="entry-card-mood">{ mood }</span>
      </div>
      <p className="entry-card-meta">{ date }</p>
      <p className="entry-card-content">{ content }</p>
      <div className="entry-card-controls">
        <button onClick={handleDelete}>Delete</button>
      </div>
    </li>
  );
};

export default EntryCard;
