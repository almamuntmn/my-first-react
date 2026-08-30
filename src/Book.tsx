import React from 'react';

interface BookProps {
    name: string
}

const Book = ({name}: BookProps) => {
    return (
        <div>
            <h2>Books: {name}</h2>

        </div>
    );
};

export default Book;