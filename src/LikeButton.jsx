import { useState } from "react";


export default function LikeButton() {
    let [isLiked, setIsLiked] = useState(false);
    let [click,setClick]=useState(0);;
    let toggleLike = () => {
        let newVal = !isLiked;
        console.log(newVal);
        setIsLiked(newVal);

    }
    let likeStyle = { color:"red"};
    return (
        <div>
            <p>Click Count: {click}</p>
            <p onClick={() => {
                toggleLike();
                setClick(prev => prev + 1);
            }}>
                {isLiked ? <i className="fa-solid fa-heart " style={likeStyle}></i> : <i className="fa-regular fa-heart"></i>}
                </p>


        </div>
    );
}
