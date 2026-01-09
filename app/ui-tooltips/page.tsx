import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiTooltipsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                      <div className="page-wrapper cardhead">
                          <div className="content">
          				
          					
          					<div className="page-header">
          						<div className="row">
          							<div className="col-sm-12">
          								<h3 className="page-title">Tooltip</h3>
          							</div>
          						</div>
          					</div>
          					
          					
          					<div className="row">
          					
          						
                                  <div className="col-xl-12">
                                      <div className="card">
                                          <div className="justify-between card-header">
                                              <div className="card-title">
                                                  Colored Tooltips
                                              </div>                                    
                                          </div>
                                          <div className="card-body">
                                              <div className="btn-list">
                                                  <button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-primary" data-bs-placement="top" data-bs-original-title="Primary Tooltip">
                                                      Primary Tooltip
                                                  </button>
                                                  <button type="button" className="btn btn-secondary" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-secondary" data-bs-placement="top" data-bs-original-title="Secondary Tooltip">
                                                      Secondary Tooltip
                                                  </button>
                                                  <button type="button" className="btn btn-warning" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-warning" data-bs-placement="top" data-bs-original-title="Warning Tooltip">
                                                      Warning Tooltip
                                                  </button>
                                                  <button type="button" className="btn btn-info" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-info" data-bs-placement="top" data-bs-original-title="Info Tooltip">
                                                      Info Tooltip
                                                  </button>
                                                  <button type="button" className="btn btn-success" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-success" data-bs-placement="top" data-bs-original-title="Success Tooltip">
                                                      Success Tooltip
                                                  </button>
                                                  <button type="button" className="btn btn-danger" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-danger" data-bs-placement="top" data-bs-original-title="Danger Tooltip">
                                                      Danger Tooltip
                                                  </button>
                                                  <button type="button" className="btn btn-light" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-light" data-bs-placement="top" data-bs-original-title="Light Tooltip">
                                                      Light Tooltip
                                                  </button>
                                                  <button type="button" className="text-white btn btn-dark" data-bs-toggle="tooltip" data-bs-custom-className="tooltip-dark" data-bs-placement="top" data-bs-original-title="Dark Tooltip">
                                                      Dark Tooltip
                                                  </button>
                                              </div>
                                          </div>
                                          
                                      </div>
                                  </div>
          						
          						
                              </div>
          					
          					<div className="row">
          					
          						
          						<div className="col-md-12">	
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Html Element</h5>
          								</div>
          								<div className="card-body">
          									<div className="popover-list">
          										<button className="example-popover btn btn-primary" type="button" data-container="body" data-bs-toggle="tooltip" data-bs-placement="top" title="" data-bs-original-title="Popover title">Hover Me</button>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          					
          						
          						<div className="col-md-12">	
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Direction Tooltip</h5>
          								</div>
          								<div className="card-body">
          									<div className="tooltip-list">
          										<button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-placement="top" title="" data-bs-original-title="Tooltip on top">
          										  Tooltip on top
          										</button>
          										<button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-placement="right" title="" data-bs-original-title="Tooltip on right">
          										  Tooltip on right
          										</button>
          										<button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-placement="bottom" title="" data-bs-original-title="Tooltip on bottom">
          										  Tooltip on bottom
          										</button>
          										<button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-placement="left" title="" data-bs-original-title="Tooltip on left">
          										  Tooltip on left
          										</button>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          						
          						
          						<div className="col-md-6">	
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Html Element</h5>
          								</div>
          								<div className="card-body">
          									<div className="popover-list">
          										<button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-html="true" title="" data-bs-original-title="<em>Tooltip</em> <u>with</u> <b>HTML</b>">
          										  Tooltip with HTML
          										</button>
          										<button type="button" className="btn btn-primary" data-bs-toggle="tooltip" data-bs-trigger="click" data-bs-html="true" data-bs-placement="bottom" title="" data-bs-original-title="<em>Tooltip</em> <u>with</u> <b>HTML</b>">
          										  Click Me
          										</button>
          									</div>
          								</div>
          							</div>
          						</div>
          						
          
          						
          						<div className="col-md-6">	
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Disabled Elements</h5>
          								</div>
          								<div className="card-body">
          									<span className="inline-block" tabindex="0" data-bs-toggle="tooltip"
                                                  title="Disabled tooltip">
                                                  <button className="btn btn-primary" type="button" disabled="">Disabled
                                                      button
                                                  </button>
                                              </span>
                                          </div>
          							</div>
          						</div>
          						
          
          						
          						<div className="col-md-6">	
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Tooltips on Links</h5>
          								</div>
          								<div className="card-body">
          									<p className="mb-0 text-gray-500">
                                                  Hover on the link to view the <a href="javascript:void(0);"
                                                      data-bs-toggle="tooltip" data-bs-custom-className="tooltip-primary" title="Link Tooltip" className="text-primary">Tooltip</a>
                                              </p>
                                          </div>
          							</div>
          						</div>
          						
          
          						
          						<div className="col-md-6">	
          							<div className="card">
          								<div className="card-header">
          									<h5 className="card-title">Tooltip For Images</h5>
          								</div>
          								<div className="card-body">
          									<a href="javascript:void(0);" data-bs-toggle="tooltip" title="Marina Kai" data-bs-custom-className="tooltip-primary" className="me-2 avatar avatar-md online avatar-rounded">
                                                  <img src="/assets/img/profiles/avatar-01.jpg" alt="img" />
                                              </a>
                                              <a href="javascript:void(0);" data-bs-toggle="tooltip" title="Alex Carey" data-bs-custom-className="tooltip-primary" className="me-2 avatar avatar-lg online avatar-rounded">
                                                  <img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
                                              </a>
                                              <a href="javascript:void(0);" data-bs-toggle="tooltip" title="Maria John" data-bs-custom-className="tooltip-primary" className="me-2 avatar avatar-xl offline avatar-rounded">
                                                  <img src="/assets/img/profiles/avatar-03.jpg" alt="img" />
                                              </a>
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
