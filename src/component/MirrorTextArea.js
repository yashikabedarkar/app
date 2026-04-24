import React, { useState } from 'react';

const MirrorTextArea = () => {
  const [text, setText] = useState('');

  const handleTextChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', padding: '20px' }}>
      <div>
        <h3>Input Text Area</h3>
        <textarea value={text} onChange={handleTextChange} rows="10" cols="30"placeholder="Type here..."
        />
      </div>
      <div>
        <h3>Mirrored Text Area</h3>
        <textarea value={text}rows="10"   cols="30"
          readOnly />
      </div>
    </div>
  );
};

export default MirrorTextArea;