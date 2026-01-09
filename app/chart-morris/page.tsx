import { MainWrapper } from "@/components/layout/main-wrapper";

export default function ChartMorrisPage() {
  return (
    <MainWrapper>
      <div className="page-wrapper">
        <div className="content">
          
          		<div className="page-wrapper cardhead">
          			<div className="content">
          
          				<div className="row">
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Bar Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisBar1" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Stacked Bar Chart </div>
          							</div>
          							<div className="card-body">
          								<div id="morrisBar3" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="col-md-6">
          						<div className="card">
          							<div className="card-header">
          								<div className="card-title">Line Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisLine1" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-md-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="card-title">Area Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisArea1" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-md-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="card-title">Line Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisBar6" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-md-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="card-title">Line Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisBar7" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-md-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="card-title">Donut Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisDonut1" className="chart-set"></div>
          							</div>
          						</div>
          					</div>
          					
          
          					
          					<div className="flex col-md-6">
          						<div className="flex-1 card">
          							<div className="card-header">
          								<div className="card-title">Line Chart</div>
          							</div>
          							<div className="card-body">
          								<div id="morrisline" className="chart-set"></div>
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
