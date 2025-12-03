@include('layout.head')
@include('layout.header')


<section class="ui-ux-section-fifteen home-section-nine web-design-section brand-identity-sec-twenty">
	<div class="container-fluid flicker-section contact-section-one">

		<div class="content">
			<div class="row align-items-center">
				<div class="col-md-6">
					<div class="text">
						<div class="position-relative">
							<h1 class="flicker-container">READY TO START THE PROJECT</h1>
							<span class="tag">& discuss</span>
						</div>
						<div class="custom-width w-100">
							<a class="start-project" href="">Start project</a>
							<!-- <h6>or write on</h6> -->
							<div class="d-flex align-items-center">
								<div>
									<h4>Send us an email</h4>
									<div class="click-to-copy" onclick="copyEmail(this)">
									    <h5>hello@webenix.com</h5>
									    <span><i class="fa-solid fa-copy"></i></span>
									    <span id="copied">Copied</span>
									</div>
								</div>

								<div>
									<h4>Ask a question</h4>
									<a href="tel:+1 917 690 4360">
										<div class="click-to-copy" onclick="copyEmail(this)">
									   	 <h5><a href="tel:+1 917 690 4360">+1 917 690 4360</a></h5>
									   	 <span><i class="fa-brands fa-whatsapp"></i></span>
										</div>
									</a>
								</div>
							</div>
						</div>
					</div>

					<div class="what-happen-next">
						<h4>What happens next?</h4>
						<div class="checkbox-container">
					        <label class="custom-checkbox">
					            <input required type="checkbox">
					            <span class="checkmark"></span>
					            <span class="text">An expert contacts you after having analyzed your requirements</span>
					        </label>
					        
					        <label class="custom-checkbox">
					            <input required type="checkbox">
					            <span class="checkmark"></span>
					            <span class="text">If needed, we sign an NDA to ensure the highest privacy level</span>
					        </label>
					        
					        <label class="custom-checkbox">
					            <input required type="checkbox">
					            <span class="checkmark"></span>
					            <span class="text">We submit a comprehensive project proposal with estimates, timelines, CVs, etc.</span>
					        </label>
					    </div>
					</div>

				</div>


				<div class="col-md-6">
					<div class="lets-project">
						<h4>Let’s start your <br>project right now</h4>
						<form action="{{ url("/contact") }}" method="POST">
							 @csrf
							<input required type="text" name="name" placeholder="Name*" required>
							<input required type="email" name="email" placeholder="E-mail*" required>
							<input required id="phone" type="tel" name="phone" required />
							<textarea required name="project_details" placeholder="Tell about your project"></textarea>
							<p>This site is protected by reCAPTCHA and the <a href="">Privacy Policy</a>  and  <a href="">Terms of Service</a>  apply.</p>
							<button>send message</button>
						</form>
					</div>
				</div>


			</div>
		</div>

	</div>
</section>


<section class="ui-ux-section-ten contact-section-two flicker-section">
	<div class="container-fluid p-0 overflow-hidden">
		<div class="repeated-title title d-flex justify-content-between">
			<h3 class="flicker-container">What are the next steps?</h3>
		</div>

		<div class="content">
			<div class="row">
				<div class="col-md-6 p-0">
					<div class="inner d-flex align-items-center">
						<div>
							<span>1</span>
						</div>	
						<div>
							<h4 class="m-0">Our representative contacts you within 24 hours.</h4>
						</div>
					</div>
				</div>

				<div class="col-md-6 p-0">
					<div class="inner d-flex align-items-center">
						<div>
							<span>2</span>
						</div>
						<div>
							<h4>We clarify project details and necessary requirements from you.</h4>

						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="content">
			<div class="row">
				<div class="col-md-6 p-0">
					<div class="inner d-flex align-items-center">
						<div>
							<span>3</span>
						</div>
						<div>
							<h4>We analyze and review collected requirements and form up the brief.</h4>
						</div>
					</div>
				</div>

				<div class="col-md-6 p-0">
					<div class="inner d-flex align-items-center">
						<div>
							<span>4</span>
						</div>
						<div>
							<h4>We form up the estimates and present you the proposal.</h4>
						</div>
					</div>
				</div>
			</div>
		</div>

	</div>
</section>


<section class="contact-section-three mobile-design-section-thirteen web-design-section-eleven brand-identity-sec-eighteen">
	<div class="container-fluid p-0 overflow-hidden flicker-section">
		<div class="repeated-title title d-flex justify-content-between">
			<h3 class="flicker-container">Still on the fence</h3>
		</div>

		<div class="content">
			<div class="accordion" id="accordionExample">
			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingOne">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
			       Can we sign an NDA?
			      </button>
			    </h2>
			    <div id="collapseOne" class="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			        <p>Once we finish custom mobile app design, you will get all the source files ready for development. We also provide a detailed UI kit or design system to make life easier for your developers. In addition, we stay with you to support your development team, answer questions, audit the design and make necessary changes according to the technical requirements.</p>
			      </div>
			    </div>
			  </div>

			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingTwo">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
			       Which time zones do you work in?
			      </button>
			    </h2>
			    <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			        <p>The price of each project depends on its scope, type of work and specific application design requirements. After discussing with you to get a full understanding of the project, we will provide you with a detailed estimation. But just so you know, the average rate for one of our designers is $30 per hour.</p>
			      </div>
			    </div>
			  </div>

			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingThree">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
			       Can we meet in person?
			      </button>
			    </h2>
			    <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			       <p>Yep, we do! One of our main services is creating logos and full brand identities. If you’re just starting out, we can handle the whole design process for you, from branding to app design.You can check out <a href="{{ url('/brand-identity') }}">more about our branding services</a>..</p>
			      </div>
			    </div>
			  </div>

			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingFour">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
			        Where are you legally represented?
			      </button>
			    </h2>
			    <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			        <p>A lot of our projects are under NDA, so we can’t show everything, but you can find a few of our favorites in <a href="case-studies">our portfolio</a> on the website, <a href="javascript:void(0)">Dribbble</a>, or <a href="javascript:void(0)">Behance</a>.</p>
			      </div>
			    </div>
			  </div>


			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingFive">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
			       Do I have to pay for consulting?
			      </button>
			    </h2>
			    <div id="collapseFive" class="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			        <p>You’ll have a dedicated project manager who’ll be your go-to person. They’ll manage everything with the design team. You might also hear from our Art Director and the designer working directly on your project.</p>
			      </div>
			    </div>
			  </div>

			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingSix">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
			       What is the minimum budget to get started?
			      </button>
			    </h2>
			    <div id="collapseSix" class="accordion-collapse collapse" aria-labelledby="headingSix" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			        <p>Absolutely! All of our designs are 100% custom, built from scratch—no templates, no shortcuts. That’s our promise.</p>
			      </div>
			    </div>
			  </div>

			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingSeven">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
			       What is the minimum project delivery time?
			      </button>
			    </h2>
			    <div id="collapseSeven" class="accordion-collapse collapse" aria-labelledby="headingSeven" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			       <p>It’s unlikely, but we understand your concerns, so let’s clarify. In our standard agreement, we include a provision to develop a second version of the main screen design concept if you’re not satisfied with the first. This means you’ll always have a chance to get the result you’re looking for. And in the rare cases where a second concept doesn’t meet expectations, we’ve even gone beyond to create a third option — because our priority is your satisfaction, not strict adherence to contract terms. A happy client matters more than anything, and we’re committed to making that happen.</p>
			      </div>
			    </div>
			  </div>

			  <div class="accordion-item">
			    <h2 class="accordion-header" id="headingEight">
			      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
			       How soon can we start?
			      </button>
			    </h2>
			    <div id="collapseEight" class="accordion-collapse collapse" aria-labelledby="headingEight" data-bs-parent="#accordionExample">
			      <div class="accordion-body">
			       <p>It’s unlikely, but we understand your concerns, so let’s clarify. In our standard agreement, we include a provision to develop a second version of the main screen design concept if you’re not satisfied with the first. This means you’ll always have a chance to get the result you’re looking for. And in the rare cases where a second concept doesn’t meet expectations, we’ve even gone beyond to create a third option — because our priority is your satisfaction, not strict adherence to contract terms. A happy client matters more than anything, and we’re committed to making that happen.</p>
			      </div>
			    </div>
			  </div>
			</div>
		</div>

	</div>
</section>

@include('layout.footer')
@include('layout.scripts')


