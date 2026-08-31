import type { User as UserType } from './types';

interface UserProps {
    user: UserType;
}

const User = ({ user }: UserProps) => {
    return (
        <div>
            <h3>User: {user.name}</h3>
        </div>
    );
};

export default User;