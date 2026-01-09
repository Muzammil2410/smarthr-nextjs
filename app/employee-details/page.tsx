import { MainWrapper } from "@/components/layout/main-wrapper";

export default function EmployeeDetailsPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          				
          				<div className="mb-3 flex flex-col md:flex-row items-center justify-between page-breadcrumb">
          					<div className="my-auto mb-2">
          						<h6 className="mb-3 font-medium inline-flex items-center mb-sm-0"><a href="/employees">
          							<i className="me-2 ti ti-arrow-left"></i>Employee Details</a>
          						</h6>
          					</div>
          					<div className="flex-wrap flex items-center my-xl-auto right-content">
          						<div className="mb-2">
          							<a href="#" data-bs-toggle="modal" data-bs-target="#add_bank_satutory" className="flex items-center btn btn-primary"><i className="me-2 ti ti-circle-plus"></i>Bank & Statutory</a>
          						</div>
          						<div className="ms-2 head-icons">
          							<a href="javascript:void(0);" className="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="Collapse" id="collapse-header">
          								<i className="ti ti-chevrons-up"></i>
          							</a>
          						</div>
          					</div>
          				</div>
          				
          
          				<div className="row">
          					<div className="col-xl-4 theiaStickySidebar">
          						<div className="card card-bg-1">
          							<div className="p-0 card-body">
          								<span className="border mb-2 flex avatar avatar-xl avatar-rounded border-2 border-white m-auto">
          									<img src="/assets/img/users/user-13.jpg" className="w-auto h-auto" alt="Img" />
          								</span>
          								<div className="text-center px-3 pb-3 border-b">
          									<div className="mb-3">
          										<h5 className="mb-1 flex items-center justify-center">Stephan Peralt<i className="ms-1 text-green-600 ti ti-discount-check-filled"></i></h5>
                                                  <span className="me-2 font-medium badge badge-soft-dark">
                                                      <i className="me-1 ti ti-point-filled"></i>Software Developer
                                                  </span>
          										<span className="font-medium badge badge-soft-secondary">10+ years of Experience</span>
          									</div>
          									<div>
          										<div className="mb-2 flex items-center justify-between">
          											<span className="inline-flex items-center">
          												<i className="me-2 ti ti-id"></i>
          												Client ID
          											</span>
          											<p className="text-gray-900">CLT-0024</p>
          										</div>
          										<div className="mb-2 flex items-center justify-between">
          											<span className="inline-flex items-center">
          												<i className="me-2 ti ti-star"></i>
          												Team
          											</span>
          											<p className="text-gray-900">UI/UX Design</p>
          										</div>
          										<div className="mb-2 flex items-center justify-between">
          											<span className="inline-flex items-center">
          												<i className="me-2 ti ti-calendar-check"></i>
          												Date Of Join
          											</span>
          											<p className="text-gray-900">1st Jan 2023</p>
          										</div>
          										<div className="flex items-center justify-between">
          											<span className="inline-flex items-center">
          												<i className="me-2 ti ti-calendar-check"></i>
          												Report Office
          											</span>
                                                      <div className="flex items-center">
          												<span className="me-2 mx-1 avatar avatar-sm avatar-rounded">
          													<img src="/assets/img/profiles/avatar-12.jpg" alt="Img" />
          												</span>
          												<p className="mb-0 text-gray-9">Doglas Martini</p>
          											</div>
          										</div>
          										<div className="mt-3 row gx-2">
          											<div className="col-6">
          												<div>
          													<a href="#" className="w-full btn btn-dark" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="me-1 ti ti-edit"></i>Edit Info</a>
          												</div>
          											</div>
          											<div className="col-6">
          												<div>
          													<a href="/chat" className="w-full btn btn-primary"><i className="me-1 ti ti-message-heart"></i>Message</a>
          												</div>
          											</div>
          										</div>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Basic information</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-phone"></i>
          											Phone
          										</span>
          										<p className="text-gray-900">(163) 2459 315</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-mail-check"></i>
          											Email
          										</span>
          										<a href="javascript:void(0);" className="text-blue-600 inline-flex items-center">perralt12@example.com<i className="ms-2 text-gray-900 ti ti-copy"></i></a>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-gender-male"></i>
          											Gender
          										</span>
          										<p className="text-gray-900 text-right">Male</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-cake"></i>
          											Birdthday
          										</span>
          										<p className="text-gray-900 text-right">24th July 2000</p>
          									</div>
          									<div className="flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-map-pin-check"></i>
          											Address
          										</span>
          										<p className="text-gray-900 text-right">1861 Bayonne Ave, <br /> Manchester, NJ, 08759</p>
          									</div>
          								</div>
          								<div className="p-3 border-b">
          									<div className="mb-2 flex items-center justify-between">
          										<h6>Personal Information</h6>
          										<a href="javascript:void(0);" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_personal"><i className="ti ti-edit"></i></a>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-e-passport"></i>
          											Passport No
          										</span>
          										<p className="text-gray-900">QRET4566FGRT</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-calendar-x"></i>
          											Passport Exp Date
          										</span>
          										<p className="text-gray-900 text-right">15 May 2029</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-gender-male"></i>
          											Nationality
          										</span>
          										<p className="text-gray-900 text-right">Indian</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-bookmark-plus"></i>
          											Religion
          										</span>
          										<p className="text-gray-900 text-right">Christianity</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-hotel-service"></i>
          											Marital status
          										</span>
          										<p className="text-gray-900 text-right">Yes</p>
          									</div>
          									<div className="mb-2 flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-briefcase-2"></i>
          											Employment of spouse
          										</span>
          										<p className="text-gray-900 text-right">No</p>
          									</div>
          									<div className="flex items-center justify-between">
          										<span className="inline-flex items-center">
          											<i className="me-2 ti ti-baby-bottle"></i>
          											No. of children
          										</span>
          										<p className="text-gray-900 text-right">2</p>
          									</div>
          								</div>
          							</div>
          						</div>
                                  <div className="mb-2 flex items-center justify-between">
                                      <h6>Emergency Contact Number</h6>
                                      <a href="javascript:void(0);" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_emergency"><i className="ti ti-edit"></i></a>
                                  </div>
                                  <div className="card">
                                      <div className="p-0 card-body">
                                          <div className="p-3 border-b">
                                              <div className="flex items-center justify-between">
                                                  <div>
                                                      <span className="inline-flex items-center">
                                                          Primary
                                                      </span>
                                                      <h6 className="mt-1 font-medium flex items-center">Adrian Peralt <span className="mx-1 inline-flex"><i className="text-red-600 ti ti-point-filled" ></i></span>Father</h6>
                                                  </div>
                                                  <p className="text-gray-900">+1 127 2685 598</p>
                                              </div>
                                          </div>
                                          <div className="p-3 border-b">
                                              <div className="flex items-center justify-between">
                                                  <div>
                                                      <span className="inline-flex items-center">
                                                          Secondry
                                                      </span>
                                                      <h6 className="mt-1 font-medium flex items-center">Karen Wills <span className="mx-1 inline-flex"><i className="text-red-600 ti ti-point-filled" ></i></span>Mother</h6>
                                                  </div>
                                                  <p className="text-gray-900">+1 989 7774 787</p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
          					</div>
          					<div className="col-xl-8">
          						<div>
          							<div className="tab-content custom-accordion-items">
          								<div className="tab-pane active show" id="bottom-justified-tab1" role="tabpanel">
          									<div className="accordion accordions-items-seperate" id="accordionExample">
          										<div className="accordion-item">
                                                      <div className="accordion-header" id="headingOne">
          												<div className="accordion-button">
          													<div className="flex items-center flex-1">
          														<h5>About Employee</h5>
          														<a href="#" className="btn btn-sm btn-icon ms-auto" data-bs-toggle="modal" data-bs-target="#edit_employee"><i className="ti ti-edit"></i></a>
          														<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderOne" aria-expanded="false" aria-controls="primaryBorderOne">
          															<i className="text-lg ti ti-chevron-down"></i>
          														</a>
          													</div>
          												</div>
                                                      </div>
          											<div id="primaryBorderOne" className="border-t accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
          												<div className="mt-2 accordion-body">
          														As an award winning designer, I deliver exceptional quality work and bring value to your brand! With 10 years of experience and 350+ projects completed worldwide with satisfied customers, I developed the 360° brand approach, which helped me to create numerous brands that are relevant, meaningful and loved.
                                                          </div>
                                                      </div>
                                                  </div>
          										<div className="accordion-item">
                                                      <div className="accordion-header" id="headingTwo">
                                                          <div className="accordion-button">
                                                              <div className="flex items-center flex-1">
                                                                  <h5>Bank Information</h5>
                                                                  <a href="#" className="btn btn-sm btn-icon ms-auto" data-bs-toggle="modal" data-bs-target="#edit_bank"><i className="ti ti-edit"></i></a>
          														<a href="#" className="flex items-center collapsed collapse-arrow"  data-bs-toggle="collapse" data-bs-target="#primaryBorderTwo" aria-expanded="false" aria-controls="primaryBorderTwo">
          															<i className="text-lg ti ti-chevron-down"></i>
          														</a>
                                                              </div>
                                                          </div>
                                                      </div>
          											<div id="primaryBorderTwo" className="border-t accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
          												<div className="accordion-body">
                                                              <div className="row">
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Bank Name
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">Swiz Intenational Bank</h6>
                                                                  </div>
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Bank account no
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">159843014641</h6>
                                                                  </div>
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          IFSC Code
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">ICI24504</h6>
                                                                  </div>
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Branch
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">Alabama USA</h6>
                                                                  </div>
                                                              </div>
                                                          </div>
          											</div>
          										</div>
          										<div className="accordion-item">
                                                      <div className="accordion-header" id="headingThree">
                                                          <div className="accordion-button">
          													<div className="flex items-center justify-between flex-1">
          														<h5>Family Information</h5>														
          														<div className="flex">
          															<a href="#" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_familyinformation"><i className="ti ti-edit"></i></a>
          															<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderThree" aria-expanded="false" aria-controls="primaryBorderThree">
          																<i className="text-lg ti ti-chevron-down"></i>
          															</a>
          														</div>
          													</div>
          												</div>                                       
                                                      </div>
          											<div id="primaryBorderThree" className="border-t accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
          												<div className="accordion-body">
          													<div className="row">
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Name
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">Hendry Peralt</h6>
                                                                  </div>
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Relationship
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">Brother</h6>
                                                                  </div>
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Date of birth
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">25 May 2014</h6>
                                                                  </div>
                                                                  <div className="col-md-3">
                                                                      <span className="inline-flex items-center">
                                                                          Phone
                                                                      </span>
                                                                      <h6 className="mt-1 font-medium flex items-center">+1 265 6956 961</h6>
                                                                  </div>
                                                              </div>
                                                          </div>
          											</div>
          										</div>
          										<div className="row">
          											<div className="col-md-6">
          												<div className="accordion-item">
          													<div className="row">												
          														<div className="accordion-header" id="headingFour">
          															<div className="accordion-button">
          																<div className="flex items-center justify-between flex-1">
          																	<h5>Education Details</h5>														
          																	<div className="flex">
          																		<a href="#" className="btn btn-icon btn-sm"  data-bs-toggle="modal" data-bs-target="#edit_education"><i className="ti ti-edit"></i></a>
          																		<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderFour" aria-expanded="false" aria-controls="primaryBorderFour">
          																			<i className="text-lg ti ti-chevron-down"></i>
          																		</a>
          																	</div>
          																</div>
          															</div>                                       
          														</div>
          														<div id="primaryBorderFour" className="border-t accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
          															<div className="accordion-body">
          																<div>
          																	<div className="mb-3">
          																		<div className="flex items-center justify-between">
          																			<div>
          																				<span className="font-normal inline-flex items-center">
          																					Oxford University
          																				</span>
          																				<h6 className="mt-1 flex items-center">Computer Science</h6>
          																			</div>
          																			<p className="text-gray-900">2020 - 2022</p>
          																		</div>
          																	</div>
          																	<div className="mb-3">
          																		<div className="flex items-center justify-between">
          																			<div>
          																				<span className="font-normal inline-flex items-center">
          																					Cambridge University
          																				</span>
          																				<h6 className="mt-1 flex items-center">Computer Network & Systems</h6>
          																			</div>
          																			<p className="text-gray-900">2016- 2019</p>
          																		</div>
          																	</div>
          																	<div>
          																		<div className="flex items-center justify-between">
          																			<div>
          																				<span className="font-normal inline-flex items-center">
          																					Oxford School
          																				</span>
          																				<h6 className="mt-1 flex items-center">Grade X</h6>
          																			</div>
          																			<p className="text-gray-900">2012 - 2016</p>
          																		</div>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          											<div className="col-md-6">
          												<div className="accordion-item">
          													<div className="row">												
          														<div className="accordion-header" id="headingFive">
          															<div className="accordion-button collapsed">
          																<div className="flex items-center justify-between flex-1">
          																	<h5>Experience</h5>														
          																	<div className="flex">
          																		<a href="#" className="btn btn-icon btn-sm" data-bs-toggle="modal" data-bs-target="#edit_experience"><i className="ti ti-edit"></i></a>
          																		<a href="#" className="flex items-center collapsed collapse-arrow" data-bs-toggle="collapse" data-bs-target="#primaryBorderFive" aria-expanded="false" aria-controls="primaryBorderFive">
          																			<i className="text-lg ti ti-chevron-down"></i>
          																		</a>
          																	</div>
          																</div>
          															</div>                                       
          														</div>
          														<div id="primaryBorderFive" className="border-t accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
          															<div className="accordion-body">
          																<div>
          																	<div className="mb-3">
          																		<div className="flex items-center justify-between">
          																			<div>
          																				<h6 className="font-medium inline-flex items-center">
          																					Google
          																				</h6>
          																				<span className="mt-1 flex items-center badge bg-secondary-transparent"><i className="me-1 ti ti-point-filled"></i>UI/UX Developer</span>
          																			</div>
          																			<p className="text-gray-900">Jan 2013 - Present</p>
          																		</div>
          																	</div>
          																	<div className="mb-3">
          																		<div className="flex items-center justify-between">
          																			<div>
          																				<h6 className="font-medium inline-flex items-center">
          																					Salesforce
          																				</h6>
          																				<span className="mt-1 flex items-center badge bg-secondary-transparent"><i className="me-1 ti ti-point-filled"></i>Web Developer</span>
          																			</div>
          																			<p className="text-gray-900">Dec 2012- Jan 2015</p>
          																		</div>
          																	</div>
          																	<div>
          																		<div className="flex items-center justify-between">
          																			<div>
          																				<h6 className="font-medium inline-flex items-center">
          																					HubSpot
          																				</h6>
          																				<span className="mt-1 flex items-center badge bg-secondary-transparent"><i className="me-1 ti ti-point-filled"></i>Software Developer</span>
          																			</div>
          																			<p className="text-gray-900">Dec 2011- Jan 2012</p>
          																		</div>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
          										</div>			
          										<div className="card">
          											<div className="card-body">
          												<div className="p-0 mb-3 contact-grids-tab">
          													<ul className="nav nav-underline" id="myTab" role="tablist">
          														<li className="nav-item" role="presentation">
          															<button className="nav-link active" id="info-tab2" data-bs-toggle="tab" data-bs-target="#basic-info2" type="button" role="tab" aria-selected="true">Projects</button>
          														</li>
          														<li className="nav-item" role="presentation">
          															<button className="nav-link" id="address-tab2" data-bs-toggle="tab" data-bs-target="#address2" type="button" role="tab" aria-selected="false">Assets</button>
          														</li>
          													</ul>
          												</div>
          												<div className="tab-content" id="myTabContent3">
          													<div className="tab-pane fade show active" id="basic-info2" role="tabpanel" aria-labelledby="info-tab2" tabindex="0">
          														<div className="row">
          															<div className="flex col-md-6">
          																<div className="mb-4 flex-1 card mb-md-0">
          																	<div className="card-body">
          																		<div className="pb-3 mb-3 flex items-center border-b">
          																			<a href="/project-details" className="flex-shrink-0 me-2">
          																				<img src="/assets/img/social/project-03.svg" alt="Img" />
          																			</a>
          																			<div>
          																				<h6 className="mb-1"><a href="/project-details">World Health</a></h6>
          																				<div className="flex items-center">
          																					<p className="mb-0 text-sm">8 tasks</p>
          																					<p className="text-sm"><span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>15 Completed</p>
          																				</div>
          																			</div>
          																		</div>
          																		<div className="row">
          																			<div className="col-md-6">
          																				<div>
          																					<span className="mb-1 block">Deadline</span>
          																					<p className="text-gray-900">31 July 2025</p>
          																				</div>
          																			</div>
          																			<div className="col-md-6">
          																				<div>
          																					<span className="mb-1 block">Project Lead</span>
          																					<a href="#" className="font-normal flex items-center">
          																						<img className="me-2 rounded-full avatar avatar-sm" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																						Leona
          																					</a>
          																				</div>
          																			</div>
          																		</div>
          																	</div>
          																</div>
          															</div>
          															<div className="flex col-md-6">
          																<div className="mb-0 flex-1 card">
          																	<div className="card-body">
          																		<div className="pb-3 mb-3 flex items-center border-b">
          																			<a href="/project-details" className="flex-shrink-0 me-2">
          																				<img src="/assets/img/social/project-01.svg" alt="Img" />
          																			</a>
          																			<div>
          																				<h6 className="mb-1 truncate"><a href="/project-details">Hospital Administration</a></h6>
          																				<div className="flex items-center">
          																					<p className="mb-0 text-sm">8 tasks</p>
          																					<p className="text-sm"><span className="mx-1"><i className="text-primary ti ti-point-filled"></i></span>15 Completed</p>
          																				</div>
          																			</div>
          																		</div>
          																		<div className="row">
          																			<div className="col-md-6">
          																				<div>
          																					<span className="mb-1 block">Deadline</span>
          																					<p className="text-gray-900">31 July 2025</p>
          																				</div>
          																			</div>
          																			<div className="col-md-6">
          																				<div>
          																					<span className="mb-1 block">Project Lead</span>
          																					<a href="#" className="font-normal flex items-center">
          																						<img className="me-2 rounded-full avatar avatar-sm" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																						Leona
          																					</a>
          																				</div>
          																			</div>
          																		</div>
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          													<div className="tab-pane fade" id="address2" role="tabpanel" aria-labelledby="address-tab2" tabindex="0">
          														<div className="row">
          															<div className="flex col-md-12">
          																<div className="flex-1 card">
          																	<div className="card-body">
          																		<div className="items-center row">
          																			<div className="col-md-8">
          																				<div className="flex items-center">
          																					<a href="/project-details" className="flex-shrink-0 me-2">
          																						<img src="/assets/img/products/product-05.jpg" className="rounded-full img-fluid" alt="img" />
          																					</a>
          																					<div>
          																						<h6 className="mb-1"><a href="/project-details">Dell Laptop - #343556656</a></h6>
          																						<div className="flex items-center">
          																								<p><span className="text-primary">AST - 001<i className="text-primary mx-1 ti ti-point-filled"></i></span>Assigned on 22 Nov, 2022 10:32AM </p>
          																						</div>
          																					</div>
          																				</div>																			
          																			</div>
          																			<div className="col-md-3">
          																				<div>
          																					<span className="mb-1 block">Assigned by</span>
          																					<a href="#" className="font-normal flex items-center">
          																						<img className="me-2 rounded-full avatar avatar-sm" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																						Andrew Symon
          																					</a>
          																				</div>
          																			</div>
          																			<div className="col-md-1">
          																				<div className="ms-2 dropdown">
          																					<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          																						<i className="ti ti-dots-vertical"></i>
          																					</a>
          																					<ul className="p-3 dropdown-menu dropdown-menu-end">
          																						<li>
          																							<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#asset_info">View Info</a>
          																						</li>
          																						<li>
          																							<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#refuse_msg">Raise Issue </a>
          																						</li>
          																					</ul>
          																				</div>
          																			</div>
          																		</div>																		
          																	</div>
          																</div>
          															</div>
          															<div className="flex col-md-12">
          																<div className="mb-0 flex-1 card">
          																	<div className="card-body">
          																		<div className="items-center row">
          																			<div className="col-md-8">
          																				<div className="flex items-center">
          																					<a href="/project-details" className="flex-shrink-0 me-2">
          																						<img src="/assets/img/products/product-06.jpg" className="rounded-full img-fluid" alt="img" />
          																					</a>
          																					<div>
          																						<h6 className="mb-1"><a href="/project-details">Bluetooth Mouse  - #478878</a></h6>
          																						<div className="flex items-center">
          																								<p><span className="text-primary">AST - 001<i className="text-primary mx-1 ti ti-point-filled"></i></span>Assigned on 22 Nov, 2022 10:32AM </p>
          																						</div>
          																					</div>
          																				</div>																			
          																			</div>
          																			<div className="col-md-3">
          																				<div>
          																					<span className="mb-1 block">Assigned by</span>
          																					<a href="#" className="font-normal flex items-center">
          																						<img className="me-2 rounded-full avatar avatar-sm" src="/assets/img/profiles/avatar-01.jpg" alt="Img" />
          																						Andrew Symon
          																					</a>
          																				</div>
          																			</div>
          																			<div className="col-md-1">
          																				<div className="ms-2 dropdown">
          																					<a href="javascript:void(0);" className="inline-flex items-center" data-bs-toggle="dropdown" aria-expanded="false">
          																						<i className="ti ti-dots-vertical"></i>
          																					</a>
          																					<ul className="p-3 dropdown-menu dropdown-menu-end">
          																						<li>
          																							<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#asset_info">View Info</a>
          																						</li>
          																						<li>
          																							<a href="javascript:void(0);" className="rounded-sm dropdown-item" data-bs-toggle="modal" data-bs-target="#refuse_msg">Raise Issue </a>
          																						</li>
          																					</ul>
          																				</div>
          																			</div>
          																		</div>																		
          																	</div>
          																</div>
          															</div>
          														</div>
          													</div>
          												</div>
          											</div>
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
          				<p>Designed &amp; Developed By <a href="#" className="text-primary">Dreams</a></p>
          			</div>
        </div>
      </div>
    </MainWrapper>
  );
}
