import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormGridGuttersPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col">
          							<h3 className="page-title">Grid & Gutters</h3>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Form Grid
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="mb-3 col-md-6">
          										<label className="form-label">First Name</label>
          										<input type="text" className="form-control" placeholder="First Name" />
          									</div>
          									<div className="mb-3 col-md-6">
          										<label className="form-label">Last Name</label>
          										<input type="text" className="form-control" placeholder="Last Name" />
          									</div>
          									<div className="mb-3 col-md-6">
          										<label className="form-label">Address</label>
          										<div className="row">
          											<div className="mb-3 col-xl-12">
          												<input type="text" className="form-control" placeholder="Street" />
          											</div>
          											<div className="mb-3 col-xl-12">
          												<input type="text" className="form-control" placeholder="Landmark" />
          											</div>
          											<div className="mb-3 col-xxl-6 col-xl-12">
          												<input type="text" className="form-control" placeholder="City" />
          											</div>
          											<div className="mb-3 col-xxl-6 col-xl-12">
          												<select id="inputState1" className="form-select">
          													<option selected="">State</option>
          													<option>...</option>
          												</select>
          											</div>
          											<div className="mb-3 col-xxl-6 col-xl-12">
          												<input type="text" className="form-control" placeholder="Postal/Zip code" />
          											</div>
          											<div className="mb-3 col-xxl-6 col-xl-12">
          												<select id="inputCountry" className="form-select">
          													<option selected="">Country</option>
          													<option>...</option>
          												</select>
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 col-md-6">
          										<div className="row">
          											<div className="mb-3 col-xl-12">
          												<label className="form-label">Email</label>
          												<input type="email" className="form-control" placeholder="Email" />
          											</div>
          											<div className="mb-3 col-xl-12">
          												<label className="form-label">DOB</label>
          												<input type="date" className="form-control" />
          											</div>
          											<div className="mb-3 col-xl-12">
          												<div className="row">
          													<label className="mb-1 form-label">Maritial Status</label>
          													<div className="col-xl-6">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value=""
          																id="status-married" required="" />
          															<label className="form-check-label" htmlFor="status-married">
          																Married
          															</label>
          														</div>
          													</div>
          													<div className="col-xl-6">
          														<div className="form-check">
          															<input className="form-check-input" type="checkbox" value=""
          																id="status-unmarried" required="" />
          															<label className="form-check-label" htmlFor="status-unmarried">
          																Single
          															</label>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-xl-12">
          
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 col-md-6">
          										<label className="form-label">Contact Number</label>
          										<input type="number" className="form-control" placeholder="Phone Number" />
          									</div>
          									<div className="mb-3 col-md-6">
          										<label className="form-label">Alternative Contact</label>
          										<input type="number" className="form-control" placeholder="Phone Number" />
          									</div>
          									<div className="col-md-12">
          										<div className="mb-3 form-check">
          											<input className="form-check-input" type="checkbox" id="gridCheck" />
          											<label className="form-check-label" htmlFor="gridCheck">
          												Check me out
          											</label>
          										</div>
          									</div>
          									<div className="col-md-12">
          										<button type="submit" className="btn btn-primary">Sign in</button>
          									</div>
          								</div>
          							</div>
          
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Gutters
          								</div>
          
          							</div>
          							<div className="card-body">
          								<form className="mt-0 row g-3">
          									<div className="col-md-6">
          										<label className="form-label">First Name</label>
          										<input type="text" className="form-control" placeholder="First Name" />
          									</div>
          									<div className="col-md-6">
          										<label className="form-label">Last Name</label>
          										<input type="text" className="form-control" placeholder="Last Name" />
          									</div>
          									<div className="col-md-6">
          										<label htmlFor="inputEmail4" className="form-label">Email</label>
          										<input type="email" className="form-control" id="inputEmail4" />
          									</div>
          									<div className="col-md-6">
          										<label htmlFor="inputPassword4" className="form-label">Password</label>
          										<input type="password" className="form-control" id="inputPassword4" />
          									</div>
          									<div className="col-12">
          										<label htmlFor="inputAddress" className="form-label">Address</label>
          										<input type="text" className="form-control" id="inputAddress" />
          									</div>
          									<div className="col-12">
          										<label htmlFor="inputAddress2" className="form-label">Address 2</label>
          										<input type="text" className="form-control" id="inputAddress2" />
          									</div>
          									<div className="col-md-6">
          										<label htmlFor="inputCity" className="form-label">City</label>
          										<input type="text" className="form-control" id="inputCity" />
          									</div>
          									<div className="col-md-4">
          										<label htmlFor="inputState" className="form-label">State</label>
          										<select id="inputState" className="form-select">
          											<option selected="">Choose...</option>
          											<option>...</option>
          										</select>
          									</div>
          									<div className="col-md-2">
          										<label htmlFor="inputZip" className="form-label">Zip</label>
          										<input type="text" className="form-control" id="inputZip" />
          									</div>
          									<div className="col-12">
          										<div className="form-check">
          											<input className="form-check-input" type="checkbox" id="gridCheck3" />
          											<label className="form-check-label" htmlFor="gridCheck3">
          												Check me out
          											</label>
          										</div>
          									</div>
          									<div className="col-12">
          										<button type="submit" className="btn btn-primary">Sign in</button>
          									</div>
          								</form>
          							</div>
          
          						</div>
          					</div>
          				</div>
          			</div>
          
          			<div className="bg-white p-3 hidden sm:flex items-center justify-between border-t footer">
          				<p className="mb-0">2014 - 2025 &copy; SmartHR.</p>
          				<p>Designed &amp; Developed By <a href="javascript:void(0);" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
