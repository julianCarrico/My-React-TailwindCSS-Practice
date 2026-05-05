const Header = () => {
    return (
        <div className="flex justify-between items center px-8 py-4 bg-orange-200 text-orange-600">
            <div className="flex items-center">
                <div className="mx-4"> About</div>
                <div className="mx-4">Store</div>
            </div>
            <div className="flex items-center">
                <div className="mx-4">Preferences</div>
                <div className="mx-4">
                    <i className="fa-solid fa-user text-3xl text-violet-600"></i>
                </div>
            </div>
        </div>
    );
}

export default Header;