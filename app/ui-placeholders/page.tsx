import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiPlaceholdersPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<div className="page-title">
          						<h3>Placeholders</h3>
          					</div>
          				</div>
          				<div className="row">
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="pb-0 card-body card-buttons">
          								<h4 className="header-title">Placeholders</h4>
          								<p className="text-gray-500">In the example below, we take a typical card component and
          									recreate it with placeholders applied to create a “loading card”. Size and
          									proportions are the same between the two.</p>
          
          								<div className="row">
          									<div className="col-md-6">
          										<div className="border card shadow-none">
          											<img src="/assets/img/img-1.jpg" className="card-img-top" alt="..." />
          
          											<div className="card-body">
          												<h5 className="card-title">Card title</h5>
          												<p className="card-text">Some quick example text to build on the card title
          													and make up the bulk of the card's
          													content.</p>
          												<a href="#" className="btn btn-primary">Go somewhere</a>
          											</div>
          										</div>
          									</div>
          									<div className="col-md-6">
          										<div className="border mb-0 card shadow-none" aria-hidden="true">
          											<img src="/assets/img/img-2.jpg" className="card-img-top" alt="..." />
          											<div className="card-body">
          												<p className="card-title placeholder-glow">
          													<span className="placeholder col-6"></span>
          												</p>
          												<p className="card-text placeholder-glow">
          													<span className="placeholder col-7"></span>
          													<span className="placeholder col-4"></span>
          													<span className="placeholder col-4"></span>
          													<span className="placeholder col-6"></span>
          													<span className="placeholder col-8"></span>
          												</p>
          												<a href="#" tabindex="-1"
          													className="btn btn-primary disabled placeholder col-6"></a>
          											</div>
          										</div>
          									</div>
          								</div>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body card-buttons">
          								<h4 className="header-title">Width</h4>
          								<p className="text-gray-500">You can change the <code>width</code> through grid column classes,
          									width utilities, or inline styles.</p>
          
          								<span className="placeholder col-6"></span>
          								<span className="w-3/4 placeholder"></span>
          								<span className="placeholder" style="width: 25%;"></span>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body card-buttons">
          								<h4 className="header-title">Sizing</h4>
          								<p className="text-gray-500">The size of <code>.placeholder</code>s are based on the
          									typographic style of the parent element. Customize them with sizing modifiers:
          									<code>.placeholder-lg</code>, <code>.placeholder-sm</code>, or
          									<code>.placeholder-xs</code>.
          								</p>
          
          								<span className="placeholder col-12 placeholder-lg"></span>
          								<span className="placeholder col-12"></span>
          								<span className="placeholder col-12 placeholder-sm"></span>
          								<span className="placeholder col-12 placeholder-xs"></span>
          							</div> 
          						</div> 
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-body card-buttons">
          								<h4 className="header-title">Color</h4>
          								<p className="text-gray-500">By default, the <code>placeholder</code> uses
          									<code>currentColor</code>. This can be overriden with a custom color or utility
          									class.
          								</p>
          								<span className="placeholder col-12"></span>
          								<span className="bg-primary placeholder col-12"></span>
          								<span className="bg-secondary placeholder col-12"></span>
          								<span className="bg-green-600 placeholder col-12"></span>
          								<span className="bg-red-600 placeholder col-12"></span>
          								<span className="bg-yellow-600 placeholder col-12"></span>
          								<span className="bg-blue-600 placeholder col-12"></span>
          								<span className="bg-gray-100 placeholder col-12"></span>
          								<span className="bg-gray-900 placeholder col-12"></span>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body card-buttons">
          								<h4 className="header-title">How it works</h4>
          								<p className="text-gray-500">Create placeholders with the <code>.placeholder</code> class and a
          									grid column class (e.g., <code>.col-6</code>) to set the <code>width</code>. They
          									can replace the text inside an element or as be added as a modifier class to an
          									existing component.</p>
          								<p aria-hidden="true">
          									<span className="placeholder col-6"></span>
          								</p>
          								<a href="#" className="btn btn-primary disabled placeholder col-4" aria-hidden="true"></a>
          							</div>
          						</div>
          						<div className="card">
          							<div className="card-body card-buttons">
          								<h4 className="header-title">Animation</h4>
          								<p className="text-gray-500">Animate placehodlers with <code>.placeholder-glow</code> or
          									<code>.placeholder-wave</code> to better convey the perception of something being
          									<em>actively</em> loaded.
          								</p>
          								<p className="placeholder-glow">
          									<span className="placeholder col-12"></span>
          								</p>
          								<p className="mb-0 placeholder-wave">
          									<span className="placeholder col-12"></span>
          								</p>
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
