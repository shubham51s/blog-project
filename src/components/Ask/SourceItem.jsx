import { Link, useNavigate } from "react-router-dom";
import noImage from "../../assets/images/noPreviewImage.png";
import { getImageUrl } from "../../utils/common";
import { formatMonthAndDayShort } from "../../utils/monthDateFormatter";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";

export default function SourceItem({ item }) {
  const { userInfo } = useContext(UserContext);
  const navigate = useNavigate();

  const handleUserNavigation = (e) => {
    e.stopPropagation();
    navigate(`/profile/${item.author.username}`);
  };

  return (
    <Link to={`/${item.slug}`} target="_blank" className="flex items-center custom-gap-5 rounded-xl custom-bg-8 padding-33">
      <img src={item.previewImg ? getImageUrl(item.previewImg) : noImage} className="height-2 width-4 shrink-0 rounded object-cover" />

      <div className="min-w-0">
        <p className="line-clamp1 custom-fs-1 font-semibold color1">{item.heading}</p>
        <p className="font16 color-4 margin44">
          <span>{userInfo._id === item.author._id ? "You" : item.author.name}</span> · {formatMonthAndDayShort(item.updatedAt)}
        </p>
      </div>
    </Link>
  );
}
