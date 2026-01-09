import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormFloatingLabelsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col">
          							<h3 className="page-title">Floating Label</h3>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Basic Examples
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 form-floating">
          									<input type="email" className="form-control" id="floatingInput"
          										placeholder="name@example.com" />
          									<label htmlFor="floatingInput">Email address</label>
          								</div>
          								<div className="form-floating">
          									<input type="password" className="form-control" id="floatingPassword"
          										placeholder="Password" />
          									<label htmlFor="floatingPassword">Password</label>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Readonly plain text
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 form-floating">
          									<input type="email" readonly className="form-control-plaintext"
          										id="floatingEmptyPlaintextInput" placeholder="name@example.com" />
          									<label htmlFor="floatingEmptyPlaintextInput">Empty input</label>
          								</div>
          								<div className="form-floating">
          									<input type="email" readonly className="form-control-plaintext"
          										id="floatingPlaintextInput" placeholder="name@example.com"
          										value="name@example.com" />
          									<label htmlFor="floatingPlaintextInput">Input with value</label>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Floating Labels With Pre Defined Values
          								</div>
          							</div>
          							<div className="card-body">
          								<form className="my-3 form-floating">
          									<input type="email" className="form-control" id="floatingInputValue"
          										placeholder="name@example.com" value="test@example.com" />
          									<label htmlFor="floatingInputValue">Input with value</label>
          								</form>
          								<form className="form-floatin">
          									<input type="email" className="form-control is-invalid" id="floatingInputInvalid"
          										placeholder="name@example.com" value="test@example.com" />
          									<label htmlFor="floatingInputInvalid">Invalid input</label>
          								</form>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Textareas
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="mb-3 form-floating">
          									<textarea className="form-control" placeholder="Leave a comment here"
          										id="floatingTextarea"></textarea>
          									<label htmlFor="floatingTextarea">Description</label>
          								</div>
          								<div className="form-floating">
          									<textarea className="form-control" placeholder="Leave a comment here"
          										id="floatingTextarea2" rows="1" disabled=""></textarea>
          									<label htmlFor="floatingTextarea2">Disabled</label>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Floating Labels In Select
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="form-floating">
          									<select className="form-select" id="floatingSelect"
          										aria-label="Floating label select example">
          										<option selected>Open this select menu</option>
          										<option value="1">One</option>
          										<option value="2">Two</option>
          										<option value="3">Three</option>
          									</select>
          									<label htmlFor="floatingSelect">Works with selects</label>
          								</div>
          							</div>
          						</div>
          					</div>
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Floating Labels With Layouts
          								</div>
          							</div>
          							<div className="card-body">
          								<div className="row g-2">
          									<div className="col-md">
          										<div className="form-floating">
          											<input type="email" className="form-control" id="floatingInputGrid"
          												placeholder="name@example.com" value="mdo@example.com" />
          											<label htmlFor="floatingInputGrid">Email address</label>
          										</div>
          									</div>
          									<div className="col-md">
          										<div className="form-floating">
          											<select className="form-select" id="floatingSelectGrid">
          												<option selected>Open this select menu</option>
          												<option value="1">One</option>
          												<option value="2">Two</option>
          												<option value="3">Three</option>
          											</select>
          											<label htmlFor="floatingSelectGrid">Works with selects</label>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          					</div>
          				</div>
          				
          
          				
          				<div className="row">
          					<div className="col-xl-12">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">
          									Floating Label Colors
          								</div>
          							</div>
          							<div className="pb-1 card-body">
          								<div className="row">
          									<div className="col-xl-4">
          										<div className="mb-3 form-floating floating-primary">
          											<input type="email" className="form-control" id="floatingInputprimary"
          												placeholder="name@example.com" />
          											<label htmlFor="floatingInputprimary">primary</label>
          										</div>
          									</div>
          									<div className="col-xl-4">
          										<div className="mb-3 form-floating floating-secondary">
          											<input type="email" className="form-control" id="floatingInputsecondary"
          												placeholder="name@example.com" />
          											<label htmlFor="floatingInputsecondary">secondary</label>
          										</div>
          									</div>
          									<div className="col-xl-4">
          										<div className="mb-3 form-floating floating-warning">
          											<input type="email" className="form-control" id="floatingInputwarning"
          												placeholder="name@example.com" />
          											<label htmlFor="floatingInputwarning">warning</label>
          										</div>
          									</div>
          									<div className="col-xl-4">
          										<div className="mb-3 form-floating floating-info">
          											<input type="email" className="form-control" id="floatingInputinfo"
          												placeholder="name@example.com" />
          											<label htmlFor="floatingInputinfo">info</label>
          										</div>
          									</div>
          									<div className="col-xl-4">
          										<div className="mb-3 form-floating floating-success">
          											<input type="email" className="form-control" id="floatingInputsuccess"
          												placeholder="name@example.com" />
          											<label htmlFor="floatingInputsuccess">success</label>
          										</div>
          									</div>
          									<div className="col-xl-4">
          										<div className="mb-3 form-floating floating-danger">
          											<input type="email" className="form-control" id="floatingInputdanger"
          												placeholder="name@example.com" />
          											<label htmlFor="floatingInputdanger">danger</label>
          										</div>
          									</div>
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
