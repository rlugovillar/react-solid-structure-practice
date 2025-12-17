const Notification = ({type, message})=>{
    if(message === null ){
        return message;
    }
        

    return(
        <div className={type}>
            {message}
        </div>
    );
}

export default Notification;