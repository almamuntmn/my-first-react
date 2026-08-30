import React from 'react';

interface UserP {
    user: {
        name: string;
    };
}

const User = ({ user }: UserP) => {
    return (
        <div>
            <h3>User: {user.name}</h3>
        </div>
    );
};

export default User;