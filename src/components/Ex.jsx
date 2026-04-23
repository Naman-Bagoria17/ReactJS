import React from 'react';
import ExChild from './ExChild';

const Ex = (props) => {
    return (
    <>
        <div>Child prop example.------</div>
            <ExChild user={props.name} />
    </> 
  );
};

export default Ex;