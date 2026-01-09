import { MainWrapper } from "@/components/layout/main-wrapper";

export default function UiPaginationPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          				<div className="page-header">
          					<h3 className="my-auto page-title">Pagination</h3>
          					<div>
          						<ol className="mb-0 breadcrumb">
          							<li className="breadcrumb-item">
          								<a href="javascript:void(0)">Ui Elements</a>
          							</li>
          							<li className="breadcrumb-item active" aria-current="page">Pagination</li>
          						</ol>
          					</div>
          				</div>
          				<div className="row">
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title"> Basic Pagination </h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation">
          									<ul className="mb-0 pagination">
          										<li className="page-item disabled"><a className="page-link"
          												href="javascript:void(0);">Previous</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">Next</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Basic Pagination with Arrow</h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation">
          									<ul className="mb-0 pagination">
          										<li className="page-item disabled"><a className="page-link"
          												href="javascript:void(0);"><i
          													className="me-2 fas fa-arrow-left-long"></i>Previous</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">Next<i
          													className="ms-2 fas fa-arrow-right-long"></i></a></li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Pagination With Icons</h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation">
          									<ul className="mb-0 pagination">
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);" aria-label="Previous">
          												<span aria-hidden="true"><i className="fas fa-angle-left"></i></span>
          											</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">3</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);" aria-label="Next">
          												<span aria-hidden="true"><i className="fas fa-angle-right"></i></span>
          											</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Pagination Sizing</h5>
          							</div>
          							<div className="flex-wrap flex justify-between card-body gap-2">
          								<nav aria-label="...">
          									<ul className="mb-0 pagination pagination-sm">
          										<li className="page-item active" aria-current="page">
          											<span className="page-link">1</span>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">3</a></li>
          									</ul>
          								</nav>
          								<nav aria-label="...">
          									<ul className="mb-0 pagination">
          										<li className="page-item active" aria-current="page">
          											<span className="page-link">1</span>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">3</a></li>
          									</ul>
          								</nav>
          								<nav aria-label="...">
          									<ul className="mb-0 pagination pagination-lg">
          										<li className="page-item active" aria-current="page">
          											<span className="page-link">1</span>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">3</a></li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Center & Right Aligned Pagination </h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation">
          									<ul className="mb-3 justify-center pagination">
          										<li className="page-item disabled">
          											<a className="page-link">Previous</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">3</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">Next</a>
          										</li>
          									</ul>
          								</nav>
          								<nav aria-label="Page navigation">
          									<ul className="mb-0 justify-end pagination">
          										<li className="page-item disabled">
          											<a className="page-link">Previous</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">3</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">Next</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Active and Disabled States</h5>
          							</div>
          							<div className="flex-wrap flex card-body">
          								<nav aria-label="..." className="me-3">
          									<ul className="mb-3 pagination">
          										<li className="page-item disabled">
          											<a className="page-link">Previous</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item active" aria-current="page">
          											<a className="page-link" href="javascript:void(0);">2</a>
          										</li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">Next</a>
          										</li>
          									</ul>
          								</nav>
          								<nav aria-label="...">
          									<ul className="pagination">
          										<li className="page-item disabled">
          											<span className="page-link">Previous</span>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item active" aria-current="page">
          											<span className="page-link">2</span>
          										</li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">Next</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Pagination Style 1</h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation" className="pagination-style-1">
          									<ul className="mb-0 pagination">
          										<li className="page-item disabled">
          											<a className="page-link" href="javascript:void(0);">
          												<i className="fas fa-angle-left align-middle"></i>
          												<i className="ri-arrow-left-s-line align-middle"></i>
          											</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">1</a></li>
          										<li className="page-item active"><a className="page-link"
          												href="javascript:void(0);">2</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">
          												<i className="fas fa-ellipsis-h"></i>
          											</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">21</a>
          										</li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">
          												<i className="fas fa-angle-right align-middle"></i>
          												<i className="ri-arrow-right-s-line align-middle"></i>
          											</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Pagination Style 2</h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation" className="pagination-style-2">
          									<ul className="mb-0 flex-wrap pagination">
          										<li className="page-item disabled">
          											<a className="page-link" href="javascript:void(0);">
          												Prev
          											</a>
          										</li>
          										<li className="page-item active"><a className="page-link"
          												href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">
          												<i className="fas fa-ellipsis-h"></i>
          											</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">17</a>
          										</li>
          										<li className="page-item">
          											<a className="text-primary page-link" href="javascript:void(0);">
          												Next
          											</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Pagination Style 3</h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation" className="pagination-style-3">
          									<ul className="mb-0 flex-wrap pagination">
          										<li className="page-item disabled">
          											<a className="page-link" href="javascript:void(0);">
          												Prev
          											</a>
          										</li>
          										<li className="page-item active"><a className="page-link"
          												href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">
          												<i className="fas fa-ellipsis-h"></i>
          											</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">16</a>
          										</li>
          										<li className="page-item">
          											<a className="text-primary page-link" href="javascript:void(0);">
          												Next
          											</a>
          										</li>
          									</ul>
          								</nav>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-xl-6">
          						<div className="card">
          							<div className="card-header">
          								<h5 className="card-title">Pagination Style 4</h5>
          							</div>
          							<div className="card-body">
          								<nav aria-label="Page navigation" className="pagination-style-4">
          									<ul className="mb-0 flex-wrap pagination">
          										<li className="page-item disabled">
          											<a className="page-link" href="javascript:void(0);">
          												Prev
          											</a>
          										</li>
          										<li className="page-item active"><a className="page-link"
          												href="javascript:void(0);">1</a></li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
          										<li className="page-item">
          											<a className="page-link" href="javascript:void(0);">
          												<i className="fas fa-ellipsis-h"></i>
          											</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">16</a>
          										</li>
          										<li className="page-item"><a className="page-link" href="javascript:void(0);">17</a>
          										</li>
          										<li className="page-item">
          											<a className="text-primary page-link" href="javascript:void(0);">
          												Next
          											</a>
          										</li>
          									</ul>
          								</nav>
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
