@include('layout.head')
@include('layout.header')


<div class="bg thankyou">
	<div class="mousehover position-relative w-100">
		<section class="banner" id="banner">
		    <div class="container-fluid p-0">
		        <div class="content text-center flicker-section" id="bannerContent">
		            <div class="position-relative">
		                <h1 class="flicker-container">ERROR 404</h1>
		                
		            <div class="d-flex justify-content-center align-items-center">
		                <a class="text-white" href="https://webenixsolutions.com/">Back to home</a>
		            </div>
		        </div>
		    </div>
		</section>
		<div class="mousehover-content w-100 position-absolute">
			<div class="row">
				<div class="col-md-12">
					<div class="d-flex justify-content-center">
						<video muted loop playsinline autoplay>
					        <source src="images/Advacatory-New.mp4" type="video/mp4">
					    </video>
				    </div>
				</div>
			</div>

			<div class="row justify-content-between">
				<div class="col-md-12">
					<div class="d-flex justify-content-between">
						<video muted loop playsinline autoplay>
					        <source src="images/software-solution.mp4" type="video/mp4">
					    </video>

					    <video muted loop playsinline autoplay>
					        <source src="images/waved.mp4" type="video/mp4">
					    </video>
					</div>
				</div>
			</div>


		</div>
	</div>

</div>

@include('layout.scripts')

