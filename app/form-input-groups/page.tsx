import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormInputGroupsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<h3 className="my-auto page-title">Input Groups</h3>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-lg-12">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic Examples</h5>
          							</div>
          							<div className="p-5 card-body">
          								<form action="#">
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Group Left</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text" id="basic-addon1">@</span>
          												<input type="text" className="form-control" placeholder="Username"
          													aria-label="Username" aria-describedby="basic-addon1" />
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Group Right</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<input type="text" className="form-control"
          													placeholder="Recipient's username" aria-label="Recipient's username"
          													aria-describedby="basic-addon2" />
          												<span className="input-group-text" id="basic-addon2">@example.com</span>
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">URL Example</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text"
          													id="basic-addon3">https://example.com/users/</span>
          												<input type="text" className="form-control" id="basic-url"
          													aria-describedby="basic-addon3" />
          											</div>
          										</div>
          									</div>
          
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Group with Price</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text">$</span>
          												<input type="text" className="form-control"
          													aria-label="Amount (to the nearest dollar)" />
          												<span className="input-group-text">.00</span>
          											</div>
          										</div>
          									</div>
          
          									<div className="mb-3 mb-0 row">
          										<label className="form-label col-lg-2">Group with Price (Left)</label>
          										<div className="col-lg-10">
          											<div className="mb-3 input-group">
          												<span className="input-group-text">$</span>
          												<span className="input-group-text">0.00</span>
          												<input type="text" className="form-control" />
          											</div>
          											<div className="input-group">
          												<span className="input-group-text">$</span>
          												<input type="text" className="form-control"
          													aria-label="Amount (to the nearest dollar)" />
          												<span className="input-group-text">.00</span>
          											</div>
          										</div>
          									</div>
          
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">With textarea</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text">With textarea</span>
          												<textarea className="form-control" aria-label="With textarea"></textarea>
          											</div>
          										</div>
          									</div>
          								</form>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Sizing</h5>
          							</div>
          							<div className="pb-1 card-body">
          								<form action="#">
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Input Group Large</label>
          										<div className="col-lg-10">
          											<div className="input-group input-group-lg">
          												<span className="input-group-text" id="inputGroup-sizing-lg">Large</span>
          												<input type="text" className="form-control"
          													aria-label="Sizing example input"
          													aria-describedby="inputGroup-sizing-lg" />
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Input Group Default</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text"
          													id="inputGroup-sizing-default">Default</span>
          												<input type="text" className="form-control"
          													aria-label="Sizing example input"
          													aria-describedby="inputGroup-sizing-default" />
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Input Group Small</label>
          										<div className="col-lg-10">
          											<div className="input-group input-group-sm">
          												<span className="input-group-text" id="inputGroup-sizing-sm">Small</span>
          												<input type="text" className="form-control"
          													aria-label="Sizing example input"
          													aria-describedby="inputGroup-sizing-sm" />
          											</div>
          										</div>
          									</div>
          								</form>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Checkbox and Radio Addons</h5>
          							</div>
          							<div className="pb-1 card-body">
          								<form action="#">
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Checkbox</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<div className="input-group-text">
          													<input className="form-check-input" type="checkbox" value=""
          														aria-label="Checkbox for following text input" />
          												</div>
          												<input type="text" className="form-control"
          													aria-label="Text input with checkbox" />
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Radio</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<div className="input-group-text">
          													<input className="form-check-input" type="radio" value=""
          														aria-label="Radio button for following text input" />
          												</div>
          												<input type="text" className="form-control"
          													aria-label="Text input with radio button" />
          											</div>
          										</div>
          									</div>
          								</form>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Multiple Addons</h5>
          							</div>
          							<div className="pb-1 card-body">
          								<form action="#">
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Radio and Text Addons</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text">
          													<input type="checkbox" />
          												</span>
          												<span className="input-group-text">$</span>
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Two Addons</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<span className="input-group-text">$</span>
          												<span className="input-group-text">0.00</span>
          												<input type="text" className="form-control" />
          											</div>
          										</div>
          									</div>
          								</form>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Buttons with dropdowns</h5>
          							</div>
          							<div className="pb-1 card-body">
          								<form action="#">
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Left Dropdown Text Addons</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<button className="btn btn-primary dropdown-toggle" type="button"
          													data-bs-toggle="dropdown" aria-expanded="false">Dropdown</button>
          												<ul className="dropdown-menu">
          													<li><a className="dropdown-item" href="javascript:void(0);">Action</a>
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Another
          															action</a></li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Something
          															else here</a></li>
          													<li>
          														<hr className="dropdown-divider">
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Separated
          															link</a></li>
          												</ul>
          												<input type="text" className="form-control"
          													aria-label="Text input with dropdown button" />
          											</div>
          										</div>
          									</div>
          
          									<div className="mb-3 mb-0 row">
          										<label className="form-label col-lg-2">Right Dropdown Text Addons</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<input type="text" className="form-control"
          													aria-label="Text input with dropdown button" />
          												<button className="btn btn-outline-primary dropdown-toggle" type="button"
          													data-bs-toggle="dropdown" aria-expanded="false">Dropdown</button>
          												<ul className="dropdown-menu dropdown-menu-end">
          													<li><a className="dropdown-item" href="javascript:void(0);">Action</a>
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Another
          															action</a></li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Something
          															else here</a></li>
          													<li>
          														<hr className="dropdown-divider">
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Separated
          															link</a></li>
          												</ul>
          											</div>
          										</div>
          									</div>
          
          									<div className="mb-3 row">
          										<label className="form-label col-lg-2">Right Dropdown Text Addons</label>
          										<div className="col-lg-10">
          											<div className="input-group">
          												<button className="btn btn-soft-primary dropdown-toggle" type="button"
          													data-bs-toggle="dropdown" aria-expanded="false">Dropdown</button>
          												<ul className="dropdown-menu">
          													<li><a className="dropdown-item" href="javascript:void(0);">Action
          															before</a></li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Another
          															action before</a></li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Something
          															else here</a></li>
          													<li>
          														<hr className="dropdown-divider">
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Separated
          															link</a></li>
          												</ul>
          												<input type="text" className="form-control"
          													aria-label="Text input with 2 dropdown buttons" />
          												<button className="btn btn-soft-primary dropdown-toggle" type="button"
          													data-bs-toggle="dropdown" aria-expanded="false">Dropdown</button>
          												<ul className="dropdown-menu dropdown-menu-end">
          													<li><a className="dropdown-item" href="javascript:void(0);">Action</a>
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Another
          															action</a></li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Something
          															else here</a></li>
          													<li>
          														<hr className="dropdown-divider">
          													</li>
          													<li><a className="dropdown-item" href="javascript:void(0);">Separated
          															link</a></li>
          												</ul>
          											</div>
          										</div>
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
