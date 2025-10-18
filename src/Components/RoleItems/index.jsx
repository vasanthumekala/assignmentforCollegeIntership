import "./index.css";

const RoleItems = (props) => {
    const {roleDetails, changeRole, isActive} = props;
    const {designation, id} = roleDetails;
    const changeRoleClicking = () => {
        changeRole(id);
    }
    const activeColor = isActive ? 'text-green' : '';
    return (
        <button onClick={changeRoleClicking} className={`button ${activeColor}`}>{designation}</button>
    )
}

export default RoleItems;