import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar navbar-dark bg-black">
            <a className="navbar-brand" href="#"><i className="fa fa-plus-circle me-1 btn btn-outline-info">React<sup>TS</sup></i></a>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                <div className="navbar-nav">
                    {/*<NavLink to="/" className="nav-item nav-link">Home</NavLink>*/}
                    <NavLink to="/" className="fa fa-plus-circle me-3 btn btn-outline-danger">Home</NavLink>

                    <NavLink to="/List" className="nav-item fa fa-plus-circle me-3 btn btn-outline-success" >Student-CRUD-Info</NavLink>

                    <NavLink to="/Contact" className="nav-item fa fa-plus-circle me-3 btn btn-outline-primary">Contact</NavLink>
                </div>
            </div>
        </nav>

    //    <nav class="navbar navbar-expand-lg navbar-dark bg-black" style="font-weight:bold;">
    //    <div class="container-fluid">
    //        <a class="navbar-brand" href="#"><i class="fa fa-plus-circle me-1 btn btn-outline-info">HOTEL_INTER-CONTINENTAL</i></a>
    //        <div class="collapse navbar-collapse">
    //            <ul class="navbar-nav ">
    //                <li class="fa fa-plus-circle me-3 btn btn-outline-danger" style="font-weight:bold;">
    //                    @Html.ActionLink("Home", "Index", "Home", new { }, new { @class = "nav-link" })
    //                </li>
    //                <li class="nav-item fa fa-plus-circle me-3 btn btn-outline-success" style="font-weight:bold;">
    //                    @Html.ActionLink("Rooms", "Index", "Rooms", new { }, new { @class = "nav-link" })
    //                </li>
    //                <li class="nav-item fa fa-plus-circle me-3 btn btn-outline-primary" style="font-weight:bold;">
    //                    @Html.ActionLink("Guests", "Index", "Guests", new { }, new { @class = "nav-link" })
    //                </li>
    //            </ul>
    //        </div>

    //        <div class="collapse navbar-collapse d-sm-inline-flex justify-content-end">
    //            <ul class="navbar-nav flex-grow-2 fa fa-plus-circle me-3 btn btn-outline-warning">
    //                <li class="">
    //                    @Html.Partial("_LoginPartial")
    //                </li>
    //            </ul>
    //        </div>

    //    </div>
    //</nav>
    );
}
export default Navbar;