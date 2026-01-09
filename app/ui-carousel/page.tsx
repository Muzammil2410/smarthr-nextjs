import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiCarouselPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Carousel</h3>
          					</div>
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Slides Only</h5>
          								<p className="sub-header">Here’s a carousel with slides only. Note the presence of the
          									<code>.d-block</code> and <code>.img-fluid</code> on carousel images to prevent
          									browser default image alignment.
          								</p>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
          									<div className="carousel-inner" role="listbox">
          										<div className="carousel-item active">
          											<img className="block img-fluid" src="/assets/img/img-1.jpg" alt="First slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-3.jpg"
          												alt="Second slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-4.jpg" alt="Third slide" />
          										</div>
          									</div>
          								</div>
          
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">With Controls</h5>
          								<p className="sub-header">Adding in the previous and next controls:</p>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
          									<div className="carousel-inner" role="listbox">
          										<div className="carousel-item active">
          											<img className="block img-fluid" src="/assets/img/img-1.jpg" alt="First slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-3.jpg"
          												alt="Second slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-4.jpg" alt="Third slide" />
          										</div>
          									</div>
          									<a className="carousel-control-prev" href="#carouselExampleControls" role="button"
          										data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</a>
          									<a className="carousel-control-next" href="#carouselExampleControls" role="button"
          										data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</a>
          								</div>
          
          							</div>
          						</div>
          					</div>
          					
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">With Indicators</h5>
          								<p className="sub-header">You can also add the indicators to the carousel, alongside the
          									controls, too.</p>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
          									<ol className="carousel-indicators">
          										<li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0"
          											className="active"></li>
          										<li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></li>
          										<li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></li>
          									</ol>
          									<div className="carousel-inner" role="listbox">
          										<div className="carousel-item active">
          											<img className="block img-fluid" src="/assets/img/img-1.jpg" alt="First slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-2.jpg"
          												alt="Second slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-4.jpg" alt="Third slide" />
          										</div>
          									</div>
          									<a className="carousel-control-prev" href="#carouselExampleIndicators" role="button"
          										data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</a>
          									<a className="carousel-control-next" href="#carouselExampleIndicators" role="button"
          										data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</a>
          								</div>
          
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">With Captions</h5>
          								<p className="sub-header">Add captions to your slides easily with the
          									<code>.carousel-caption</code> element within any <code>.carousel-item</code>.
          								</p>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleCaption" className="carousel slide" data-bs-ride="carousel">
          									<div className="carousel-inner" role="listbox">
          										<div className="carousel-item active">
          											<img src="/assets/img/img-1.jpg" alt="Slide" className="block img-fluid" />
          											<div className="hidden md:block hidden carousel-caption">
          												<h3 className="text-white">First slide label</h3>
          												<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          											</div>
          										</div>
          										<div className="carousel-item">
          											<img src="/assets/img/img-2.jpg" alt="Slide" className="block img-fluid" />
          											<div className="hidden md:block hidden carousel-caption">
          												<h3 className="text-white">Second slide label</h3>
          												<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          											</div>
          										</div>
          										<div className="carousel-item">
          											<img src="/assets/img/img-3.jpg" alt="Slide" className="block img-fluid" />
          											<div className="hidden md:block hidden carousel-caption">
          												<h3 className="text-white">Third slide label</h3>
          												<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          											</div>
          										</div>
          									</div>
          									<a className="carousel-control-prev" href="#carouselExampleCaption" role="button"
          										data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</a>
          									<a className="carousel-control-next" href="#carouselExampleCaption" role="button"
          										data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</a>
          								</div>
          
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Crossfade</h5>
          								<p className="sub-header">Add <code>.carousel-fade</code> to your carousel to animate slides
          									with a fade transition instead of a slide.</p>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleFade" className="carousel slide carousel-fade"
          									data-bs-ride="carousel">
          									<div className="carousel-inner">
          										<div className="carousel-item active">
          											<img className="block img-fluid" src="/assets/img/img-1.jpg" alt="First slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-2.jpg"
          												alt="Second slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-3.jpg" alt="Third slide" />
          										</div>
          									</div>
          									<a className="carousel-control-prev" href="#carouselExampleFade" role="button"
          										data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</a>
          									<a className="carousel-control-next" href="#carouselExampleFade" role="button"
          										data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</a>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Individual Interval</h5>
          								<p className="sub-header">Add <code>data-bs-interval=""</code> to a
          									<code>.carousel-item</code> to change the amount of time to delay between
          									automatically cycling to the next item.
          								</p>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
          									<div className="carousel-inner">
          										<div className="carousel-item active">
          											<img className="block img-fluid" src="/assets/img/img-2.jpg" alt="First slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-3.jpg"
          												alt="Second slide" />
          										</div>
          										<div className="carousel-item">
          											<img className="block img-fluid" src="/assets/img/img-4.jpg" alt="Third slide" />
          										</div>
          									</div>
          									<a className="carousel-control-prev" href="#carouselExampleInterval" role="button"
          										data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</a>
          									<a className="carousel-control-next" href="#carouselExampleInterval" role="button"
          										data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</a>
          								</div>
          
          							</div>
          						</div>
          					</div>
          					
          
          				</div>
          
          				<div className="row">
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">Disable Touch Swiping</div>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleControlsNoTouching" className="carousel slide" data-bs-touch="false"
          									data-bs-interval="false">
          									<div className="carousel-inner">
          										<div className="carousel-item active">
          											<img src="/assets/img/img-2.jpg" className="block w-full" alt="Slide" />
          										</div>
          										<div className="carousel-item">
          											<img src="/assets/img/img-3.jpg" className="block w-full" alt="Slide" />
          										</div>
          										<div className="carousel-item">
          											<img src="/assets/img/img-4.jpg" className="block w-full" alt="Slide" />
          										</div>
          									</div>
          									<button className="carousel-control-prev" type="button"
          										data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</button>
          									<button className="carousel-control-next" type="button"
          										data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</button>
          								</div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-lg-6">
          						<div className="card">
          							<div className="justify-between card-header">
          								<div className="card-title">Dark Variant</div>
          							</div>
          							<div className="card-body">
          								<div id="carouselExampleDark" className="carousel slide" data-bs-ride="carousel">
          									<div className="carousel-indicators">
          										<button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0"
          											className="active" aria-current="true" aria-label="Slide 1"></button>
          										<button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1"
          											aria-label="Slide 2"></button>
          										<button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2"
          											aria-label="Slide 3"></button>
          									</div>
          									<div className="carousel-inner">
          										<div className="carousel-item active" data-bs-interval="10000">
          											<img src="/assets/img/img-2.jpg" className="block w-full" alt="Slide" />
          											<div className="hidden md:block hidden carousel-caption">
          												<h5 className="text-fixed-white">First slide label</h5>
          												<p className="op-7">Some representative placeholder content for the first
          													slide.</p>
          											</div>
          										</div>
          										<div className="carousel-item" data-bs-interval="2000">
          											<img src="/assets/img/img-3.jpg" className="block w-full" alt="Slide" />
          											<div className="hidden md:block hidden carousel-caption">
          												<h5 className="text-fixed-white">Second slide label</h5>
          												<p className="op-7">Some representative placeholder content for the second
          													slide.</p>
          											</div>
          										</div>
          										<div className="carousel-item">
          											<img src="/assets/img/img-4.jpg" className="block w-full" alt="Slide" />
          											<div className="hidden md:block hidden carousel-caption">
          												<h5 className="text-fixed-white">Third slide label</h5>
          												<p className="op-7">Some representative placeholder content for the third
          													slide.</p>
          											</div>
          										</div>
          									</div>
          									<button className="carousel-control-prev" type="button"
          										data-bs-target="#carouselExampleDark" data-bs-slide="prev">
          										<span className="carousel-control-prev-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Previous</span>
          									</button>
          									<button className="carousel-control-next" type="button"
          										data-bs-target="#carouselExampleDark" data-bs-slide="next">
          										<span className="carousel-control-next-icon" aria-hidden="true"></span>
          										<span className="visually-hidden">Next</span>
          									</button>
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
