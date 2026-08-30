import React from 'react';
import User from './User';

interface User{
    name: string
    isLoggedIn: boolean
}

const users: User[] = [
   { name: 'Omar Sani', isLoggedIn: true},
   { name: 'Dumur Sani', isLoggedIn: true},
   { name: 'Jamar Sani', isLoggedIn: false},
   { name: 'Dj Sani', isLoggedIn: true},
]

const Users = () => {
    return (
        <div>
            {
                users.map(user => <User user={user}></User>)
            }
        </div>
    );
};

export default Users;