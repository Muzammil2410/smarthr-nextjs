import { MainWrapper } from "@/components/layout/main-wrapper";

export default function VoiceCallPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
                  <div className="page-wrapper">
                      <div className="pb-4 content">
                          
                          <div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
                              <div className="my-auto mb-2">
                                  <h2 className="mb-1">Voice Call</h2>
                                  <nav>
                                      <ol className="mb-0 breadcrumb">
                                          <li className="breadcrumb-item">
                                              <a href="/dashboard"><i className="ti ti-smart-home"></i></a>
                                          </li>
                                          <li className="breadcrumb-item">
                                              Application
                                          </li>
                                          <li className="breadcrumb-item active" aria-current="page">Voice Call</li>
                                      </ol>
                                  </nav>
                              </div>
                              <div className="head-icons">
                                  <a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
                                      <i className="ti ti-chevrons-up"></i>
                                  </a>
                              </div>
                          </div>
          
                          <div className="row">
          
                              
                              <div className="col-xxl-12">
                                  <div className="mb-0 card incoming-call">
                                      <div className="card-header">
                                          <div className="flex items-center justify-between">
                                              <div className="flex items-center">
                                                  <span className="me-2 avatar avatar-lg avatar-rounded">
          											<img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
          										</span>
                                                  <div>
                                                      <h5 className="mb-1"><a href="#">Anthony Lewis</a></h5>
                                                      <span className="block">Online</span>
                                                  </div>
                                              </div>
                                              <a href="#" className="rounded-full text-gray-900 avatar avatar-md bg-gray-200">
                                                  <i className="text-xl ti ti-user-plus"></i>
                                              </a>
                                          </div>
                                      </div>
                                      <div className="text-center relative flex flex-col justify-center card-body">
                                          <div className="mb-3 voice-call-img">
                                              <img src="/assets/img/users/user-32.jpg" className="rounded-full img-fluid" alt="img" />
                                          </div>
                                          <h4 className="display-4">Anthony Lewis</h4>
                                          <p>00:24</p>
                                          <a href="#" className="m-3 absolute avatar avatar-xl end-0 bottom-0"><img src="/assets/img/users/user-05.jpg" alt="Img" /></a>
                                      </div>
                                      <div className="card-footer">
                                          <div className="flex items-center justify-center">
                                              <a href="#" className="p-0 me-3 flex items-center justify-center btn btn-light call-item"><i className="text-xl ti ti-video"></i></a>
                                              <a href="#" className="p-0 me-3 flex items-center justify-center btn btn-danger call-item"><i className="text-xl ti ti-phone"></i></a>
                                              <a href="#" className="p-0 flex items-center justify-center btn btn-light call-item"><i className="text-xl ti ti-microphone"></i></a>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              
          
                          </div>
          
                      </div>
        </div>
      </div>
    </MainWrapper>
  );
}
