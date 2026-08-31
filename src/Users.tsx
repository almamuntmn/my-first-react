import UserComponent from './User';
import type { User } from './types';

const users: User[] = [
    { name: 'Omar Sani', isLoggedIn: true },
    { name: 'Dumur Sani', isLoggedIn: true },
    { name: 'Jamar Sani', isLoggedIn: false },
    { name: 'Dj Sani', isLoggedIn: true },
];

const Users = () => {
    return (
        <div>
            {users.map(user => (
                <UserComponent user={user} />
            ))}
        </div>
    );
};

export default Users;