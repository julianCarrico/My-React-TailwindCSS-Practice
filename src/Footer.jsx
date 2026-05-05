import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
    return (
        <div className="flex justify-between bg-violet-100 text-violet-400 border-t border-violet-200 p-4">
            <div>(this is not a real site)</div>
            <div>Made with <FontAwesomeIcon icon={faHeart} className="mx-1 text-red-600" />
                and
                <a
                    className="underline text-violet-600 mx-2"
                    href="https://tailwindcss.com"
                    target="_blank"
                >
                    Tailwind CSS
                </a>
            </div>
            <div>Created by Julian Carrico</div>
        </div>
    )
}

export default Footer