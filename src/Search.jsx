import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const Search = () => {
    return (
        <div className="flex flex-col flex-1 justify-center items-center bg-orange-100">
            <div className="text-orange-400 text-6xl mb-4">Lougle</div>
            <div className="flex mr-4 text-2xl bg-orange-200 w-96 py-4 px-8 rounded-full border border-orange-300">
                <FontAwesomeIcon icon={faMagnifyingGlass} className="mr-4 text-2xl text-orange-400" />
                <input className="bg-orange-200 flex-1 text-lg text-orange-600" />
            </div>
            <div className="flex mt-8">
                <button className="px-6 py-2 mx-2 rounded-md bg-violet-200 text-violet-500">Lougle Search</button>
                <button className="px-6 py-2 mx-2 rounded-md bg-violet-200 text-violet-500">Image Search</button>
            </div>
        </div>
    )
}

export default Search