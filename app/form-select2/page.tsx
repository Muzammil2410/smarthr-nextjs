import { MainWrapper } from "@/components/layout/main-wrapper";

export default function FormSelect2Page() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				
          				<div className="page-header">
          					<div className="row">
          						<div className="col-sm-12">
          							<h3 className="page-title">Form Select2</h3>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic Select2</h5>
          							</div>
          							<div className="card-body">
          								<select className="select">
          									<option value="s-1">Selection-1</option>
          									<option value="s-2">Selection-2</option>
          									<option value="s-3">Selection-3</option>
          									<option value="s-4">Selection-4</option>
          									<option value="s-5">Selection-5</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Multiple Select</h5>
          							</div>
          							<div className="card-body">
          								<select className="select2" multiple="multiple">
          									<option value="m-1" selected>Multiple-1</option>
          									<option value="m-2">Multiple-2</option>
          									<option value="m-3">Multiple-3</option>
          									<option value="m-4">Multiple-4</option>
          									<option value="m-5">Multiple-5</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Single Select With Placeholder</h5>
          							</div>
          							<div className="card-body">
          								<select className="select2 form-control" id="select2-placeholder-single">
          									<option value="st-1" selected>Texas</option>
          									<option value="st-2">Georgia</option>
          									<option value="st-3">California</option>
          									<option value="st-4">Washington D.C</option>
          									<option value="st-5">Virginia</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Multiple Select With Placeholder</h5>
          							</div>
          							<div className="card-body">
          								<select className="js-example-placeholder-multiple select2 js-states" multiple="multiple">
          									<option value="fr-1">Appple</option>
          									<option value="fr-2">Mango</option>
          									<option value="fr-3">Orange</option>
          									<option value="fr-4">Guava</option>
          									<option value="fr-5">Pineapple</option>
          								</select>
          							</div>
          						</div>
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Multiple Select With Placeholder</h5>
          							</div>
          							<div className="card-body">
          								<select className="select2" multiple="multiple">
          									<option value="fr-1">Appple</option>
          									<option value="fr-2">Mango</option>
          									<option value="fr-3">Orange</option>
          									<option value="fr-4">Guava</option>
          									<option value="fr-5">Pineapple</option>
          								</select>
          							</div>
          						</div>
          					</div>
          				</div>
          
          
          				<div className="row">
          					<div className="col-md-6">
          
          						
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Use select2() function on select element to convert it to Select 2.</p>
          										<select className="js-example-basic-single select2">
          											<option selected="selected">orange</option>
          											<option>white</option>
          											<option>purple</option>
          										</select>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Nested</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Add options inside the optgroups to for group options.</p>
          										<select className="form-control nested">
          											<optgroup label="Group1">
          												<option selected="selected">orange</option>
          												<option>white</option>
          												<option>purple</option>
          											</optgroup>
          											<optgroup label="Group2">
          												<option>purple</option>
          												<option>orange</option>
          												<option>white</option>
          											</optgroup>
          											<optgroup label="Group3">
          												<option>white</option>
          												<option>purple</option>
          												<option>orange</option>
          											</optgroup>
          										</select>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Placeholder</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Apply Placeholder by setting option placeholder option.</p>
          										<select className="placeholder js-states form-control">
          											<option>Choose...</option>
          											<option value="one">First</option>
          											<option value="two">Second</option>
          											<option value="three">Third</option>
          											<option value="four">Fourth</option>
          											<option value="five">Fifth</option>
          										</select>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Tagging with multi-value select boxes</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Set tags: true to convert select 2 in Tag mode.</p>
          										<select className="form-control tagging" multiple="multiple">
          											<option>orange</option>
          											<option>white</option>
          											<option>purple</option>
          										</select>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          					</div>
          
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Small Select2</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Use data('select2') function to get container of select2.</p>
          										<select className="form-control form-small select">
          											<option selected="selected">orange</option>
          											<option>white</option>
          											<option>purple</option>
          										</select>
          									</div>
          								</div>
          							</div>
          						</div>
          
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Disabling options</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Disable Select using disabled attribute.</p>
          										<select className="form-control disabled-results">
          											<option value="one">First</option>
          											<option value="two" disabled="disabled">Second</option>
          											<option value="three">Third</option>
          										</select>
          									</div>
          								</div>
          							</div>
          						</div>
          
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Limiting the number of Tagging</h5>
          							</div>
          							<div className="card-body">
          								<div className="row">
          									<div className="col-md-12">
          										<p>Set maximumSelectionLength: 2 with tags: true to limit selectin in Tag mode.
          										</p>
          										<select className="form-control tagging" multiple="multiple">
          											<option>orange</option>
          											<option>white</option>
          											<option>purple</option>
          										</select>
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
