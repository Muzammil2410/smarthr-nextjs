import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormVerticalPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col">
          							<h3 className="page-title">Vertical Form</h3>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic Form</h5>
          							</div>
          							<div className="card-body">
          								<form action="#">
          									<div className="mb-3">
          										<label className="form-label">First Name</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Last Name</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Email Address</label>
          										<input type="email" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Username</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Password</label>
          										<input type="password" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Repeat Password</label>
          										<input type="password" className="form-control" />
          									</div>
          									<div className="text-right">
          										<button type="submit" className="btn btn-primary">Submit</button>
          									</div>
          								</form>
          							</div>
          						</div>
          					</div>
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Address Form</h5>
          							</div>
          							<div className="card-body">
          								<form action="#">
          									<div className="mb-3">
          										<label className="form-label">Address Line 1</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Address Line 2</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">City</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">State</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Country</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="mb-3">
          										<label className="form-label">Postal Code</label>
          										<input type="text" className="form-control" />
          									</div>
          									<div className="text-right">
          										<button type="submit" className="btn btn-primary">Submit</button>
          									</div>
          								</form>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				<div className="row">
          					<div className="col-md-12">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Two Column Vertical Form</h5>
          							</div>
          							<div className="card-body">
          								<form action="#">
          									<h5 className="card-title">Personal Information</h5>
          									<div className="row">
          										<div className="col-md-6">
          											<div className="mb-3">
          												<label className="form-label">First Name</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Last Name</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Blood Group</label>
          												<select className="select">
          													<option>Select</option>
          													<option value="1">A+</option>
          													<option value="2">O+</option>
          													<option value="3">B+</option>
          													<option value="4">AB+</option>
          												</select>
          											</div>
          											<div className="mb-3">
          												<label className="block">Gender:</label>
          												<div className="form-check form-check-inline">
          													<input className="form-check-input" type="radio" name="gender"
          														id="gender_male" value="option1" />
          													<label className="form-check-label" htmlFor="gender_male">Male</label>
          												</div>
          												<div className="form-check form-check-inline">
          													<input className="form-check-input" type="radio" name="gender"
          														id="gender_female" value="option2" />
          													<label className="form-check-label" htmlFor="gender_female">Female</label>
          												</div>
          											</div>
          										</div>
          										<div className="col-md-6">
          											<div className="mb-3">
          												<label className="form-label">Username</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Email</label>
          												<input type="text" className="form-control" />
          											</div>
          
          											<div className="mb-3">
          												<label className="form-label">Password</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Repeat Password</label>
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          									<h5 className="card-title">Postal Address</h5>
          									<div className="row">
          										<div className="col-md-6">
          											<div className="mb-3">
          												<label className="form-label">Address Line 1</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Address Line 2</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">State</label>
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          										<div className="col-md-6">
          											<div className="mb-3">
          												<label className="form-label">City</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Country</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Postal Code</label>
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          									<div className="text-right">
          										<button type="submit" className="btn btn-primary">Submit</button>
          									</div>
          								</form>
          							</div>
          						</div>
          					</div>
          				</div>
          
          				<div className="row">
          					<div className="col-md-12">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Two Column Vertical Form</h5>
          							</div>
          							<div className="card-body">
          								<form action="#">
          									<div className="row">
          										<div className="col-md-6">
          											<h5 className="card-title">Personal details</h5>
          											<div className="mb-3">
          												<label className="form-label">Name:</label>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Password:</label>
          												<input type="password" className="form-control" />
          											</div>
          											<div className="mb-3">
          												<label className="form-label">State:</label>
          												<select className="select">
          													<option>Select State</option>
          													<option value="1">California</option>
          													<option value="2">Texas</option>
          													<option value="3">Florida</option>
          												</select>
          											</div>
          											<div className="mb-3">
          												<label className="form-label">Your Message:</label>
          												<textarea rows="5" cols="5" className="form-control"
          													placeholder="Enter message"></textarea>
          											</div>
          										</div>
          										<div className="col-md-6">
          											<h5 className="card-title">Personal details</h5>
          											<div className="row">
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">First Name:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">Last Name:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="row">
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">Email:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">Phone:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="row">
          												<div className="col-md-12">
          													<div className="mb-3">
          														<label className="form-label">Address line:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="row">
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">Country:</label>
          														<select className="select">
          															<option>Select Country</option>
          															<option value="1">USA</option>
          															<option value="2">France</option>
          															<option value="3">India</option>
          															<option value="4">Spain</option>
          														</select>
          													</div>
          												</div>
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label>State/Province:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          											<div className="row">
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">ZIP code:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          												<div className="col-md-6">
          													<div className="mb-3">
          														<label className="form-label">City:</label>
          														<input type="text" className="form-control" />
          													</div>
          												</div>
          											</div>
          										</div>
          									</div>
          									<div className="text-right">
          										<button type="submit" className="btn btn-primary">Submit</button>
          									</div>
          								</form>
          							</div>
          						</div>
          					</div>
          				</div>
          				<div className="row">
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Vertical Forms with icon
          								</div>
          
          							</div>
          							<div className="card-body">
          								<div className="mb-3">
          									<label htmlFor="form-text1" className="text-sm form-label">Enter name</label>
          									<div className="input-group">
          										<div className="input-group-text"><i className="feather-user"></i></div>
          										<input type="text" className="form-control" id="form-text1" placeholder="" />
          									</div>
          								</div>
          								<div className="mb-3">
          									<label htmlFor="form-password1" className="text-sm form-label">Enter
          										Password</label>
          									<div className="input-group">
          										<div className="input-group-text"><i className="feather-lock"></i></div>
          										<input type="password" className="form-control" id="form-password1" placeholder="" />
          									</div>
          								</div>
          								<div className="mb-3">
          									<label htmlFor="form-password1" className="text-sm form-label">Enter Repeat Password</label>
          									<div className="input-group">
          										<div className="input-group-text"><i className="feather-lock"></i></div>
          										<input type="password" className="form-control" id="form-password2" placeholder="" />
          									</div>
          								</div>
          								<button className="btn btn-primary" type="submit">Submit</button>
          							</div>
          
          						</div>
          					</div>
          
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Horizontal form label sizing
          								</div>
          
          							</div>
          							<div className="card-body">
          								<div className="mb-3">
          									<label htmlFor="colFormLabelSm" className="form-label form-label-sm">Email</label>
          									<input type="email" className="form-control form-control-sm" id="colFormLabelSm"
          										placeholder="col-form-label-sm" />
          								</div>
          								<div className="mb-3">
          									<label htmlFor="colFormLabel" className="form-label">Email</label>
          									<input type="email" className="form-control" id="colFormLabel"
          										placeholder="col-form-label" />
          								</div>
          								<div>
          									<label htmlFor="colFormLabelLg" className="form-label form-label-lg">Email</label>
          									<input type="email" className="form-control form-control-lg" id="colFormLabelLg"
          										placeholder="col-form-label-lg" />
          								</div>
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
