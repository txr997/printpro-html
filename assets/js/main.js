/*
	Template Name: AI Agentech - AI Agency & Technology HTML Template
	Author: https://themexriver.com/
	Version: 1.0
*/

(function ($) {
"use strict";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/*
	preloader-1 — a printer prints a sheet in a loop while the page loads, then it fades out
*/
function ppPreloaderInit() {

	var loader = document.querySelector(".pp-preloader-1");
	if (!loader) return null;

	if (prefersReducedMotion()) {
		return {
			done: function () {
				loader.remove();
				afterPreloader();
			}
		};
	}

	var root = document.documentElement;
	root.classList.add("pp-preloading");

	var press = loader.querySelector(".pp-preloader-1-printer");
	var finishing = false;

	// the printer and the white sheet fade out over the hero
	function finish() {
		finishing = true;

		gsap.timeline({
			onComplete: function () {
				loader.remove();
				root.classList.remove("pp-preloading");
			}
		})
			.to(press, { opacity: 0, duration: .3, ease: "power1.out" }, 0)
			.to(loader, { opacity: 0, duration: .6, ease: "power1.out" }, .2)
			.add(afterPreloader, .4);
	}

	// the window load calls it: the preloader stays exactly as long as the page takes
	function done() {
		if (!finishing) finish();
	}

	// safety: a page that never loads does not keep the preloader
	gsap.delayedCall(15, done);

	return {
		done: done
	};
}

var ppPreloader = ppPreloaderInit();


// the hero intro, played by afterPreloader
var agHero1First = null;
var agHero2First = null;
var agHero3First = null;
var agHero2Swiper = null;
var ppHero1First = null;
var ppHero1Floats = [];
var ppHero2First = null;
var ppHero2Floats = [];
var ppHero3Start = null;
var ttHero1First = null;
var ttHero1Floats = [];
var ttHero2First = null;
var ttHero2Floats = [];
var ttHero3First = null;


/*
	hero-1 (printpro) — after the preloader: the shapes fade in, the arch rises, the words follow, then the cards and the print goods fly in; the goods float for ever
*/
function ppHero1Intro() {

	var area = document.querySelector(".pp-hero-1-area");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelector(selector);
	};

	var shapes = area.querySelectorAll(".pp-hero-1-shape");
	var linePath = q(".pp-hero-1-line-path");
	var sphere = q(".pp-hero-1-sphere");
	var subtitle = q(".pp-hero-1-subtitle");
	var title = q(".pp-hero-1-title");
	var bar = q(".pp-hero-1-title .has-line");
	var text = q(".pp-hero-1-text");
	var btn = q(".pp-hero-1-btn");
	var btnIcon = q(".pp-hero-1-btn .icon");
	var arch = q(".pp-hero-1-arch");
	var man = q(".pp-hero-1-man");
	var archLine = q(".pp-hero-1-arch-line");
	var bubble = q(".pp-hero-1-bubble");
	var product = q(".pp-hero-1-product");
	var cap = q(".pp-hero-1-cap");
	var cups = q(".pp-hero-1-cups");
	var palette = q(".pp-hero-1-palette");
	var dots = area.querySelectorAll(".pp-hero-1-palette .dot");
	var pen = q(".pp-hero-1-pen");
	if (!title || !arch) return;

	// the has-line words are shown by the squeegee, not by the word tween
	var titleWords = new SplitText(title, { type: "words" }).words.filter(function (w) {
		return !w.closest(".has-line");
	});

	// from-tweens park the parts behind the preloader, afterPreloader plays the timeline
	var tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

	// the ribbon is hidden by a dash as long as the path, the intro pulls it off
	var lineLen = linePath ? linePath.getTotalLength() : 0;
	if (linePath) gsap.set(linePath, { strokeDasharray: lineLen, strokeDashoffset: lineLen });

	// the button and its arrow circle have a css transition: it stays off while they come in, then the inline styles are cleared
	gsap.set([btn, btnIcon], { transition: "none" });

	tl.from(shapes, { opacity: 0, duration: 1.4, stagger: .12, ease: "power1.out" }, 0)
		// the white ribbon is drawn along its path, like ink laid down by a press
		.to(linePath, { strokeDashoffset: 0, duration: 2.8, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" }, .2)
		.from(sphere, { scale: .6, opacity: 0, duration: 1.5 }, .1)
		.from(arch, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "power3.inOut" }, .1)
		.from(man, { scale: 1.25, duration: 1.8, ease: "power2.out" }, .1)
		.from(archLine, { opacity: 0, y: 30, duration: 1, ease: "power2.out" }, .8)
		.from(subtitle, { clipPath: "inset(0 100% 0 0)", x: -12, duration: .9, ease: "power2.out" }, .3)
		.from(titleWords, { y: 50, opacity: 0, duration: 1, stagger: .08 }, .4)
		// hand printing: an orange brush paints the ink across, uneven speed and a little lean, the word shows up behind it
		.fromTo(bar, { "--pp-bar": 0, "--pp-bar-r": "-1.6deg", "--pp-blade-r": "-8deg" }, { "--pp-bar": 1, "--pp-bar-r": "0deg", "--pp-blade-r": "5deg", duration: 1.4, ease: "power1.inOut" }, 1.1)
		.fromTo(bar, { "--pp-blade": 0 }, { "--pp-blade": 1, duration: .2, ease: "none" }, 1.1)
		.fromTo(bar, { "--pp-blade-y": "-5px" }, { "--pp-blade-y": "5px", duration: .35, repeat: 3, yoyo: true, ease: "sine.inOut" }, 1.1)
		.to(bar, { "--pp-blade": 0, duration: .35, ease: "power1.out" }, 2.25)
		.from(text, { y: 30, opacity: 0, duration: .9 }, .9)
		.from(btn, { y: 30, opacity: 0, duration: .9, clearProps: "opacity,transform,transition" }, 1.05)
		.from(btnIcon, { rotation: -180, duration: 1, ease: "back.out(1.4)", clearProps: "transform,transition" }, 1.15)
		.from(bubble, { scale: 0, opacity: 0, duration: 1, ease: "back.out(1.8)" }, 1)
		.from(product, { x: 60, opacity: 0, duration: 1 }, 1.1)
		.from(cups, { x: -80, y: 60, opacity: 0, duration: 1.1 }, 1.15)
		.from(cap, { x: 80, y: 30, rotation: 10, opacity: 0, duration: 1.1 }, 1.25)
		.from(palette, { y: 40, opacity: 0, duration: .9 }, 1.4)
		.from(dots, { scale: 0, duration: .5, stagger: .08, ease: "back.out(2)" }, 1.6)
		.from(pen, { y: -40, opacity: 0, duration: .9 }, 1.7);

	// once in, the goods float for ever (yPercent, so they never fight the fly-in)
	function float(target, vars) {
		ppHero1Floats.push(gsap.to(target, Object.assign({ ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }, vars)));
	}

	float(bubble, { yPercent: -12, duration: 2.4 });
	float(product, { yPercent: 3, duration: 3 });
	float(cap, { yPercent: -5, duration: 2.8 });
	float(cups, { yPercent: 4, duration: 3.2 });
	float(pen, { yPercent: -8, duration: 2.2 });

	ppHero1First = tl;
}

ppHero1Intro();


/*
	hero-2 (printpro) — after the preloader: the bg and the shapes fade in, the photo slides in from the right, the wave and the splash follow, then the words (the pictures in the title open their room last) and the button (the card of points stays still); the splash and three shapes float for ever
*/
function ppHero2Intro() {

	var area = document.querySelector(".pp-hero-2-area");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelector(selector);
	};

	var btn = q(".pp-hero-2-btn");
	var splash = q(".pp-hero-2-splash");

	// the button has a css transition: it stays off while the button comes in
	gsap.set(btn, { transition: "none" });

	var tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

	tl.from(area.querySelectorAll(".pp-hero-2-bg, .pp-hero-2-top, .pp-hero-2-cut, .pp-hero-2-shape"), { opacity: 0, duration: 1.4, stagger: .1, ease: "power1.out" }, 0)
		.from(q(".pp-hero-2-photo"), { x: 240, opacity: 0, duration: 1.4, ease: "power3.out", clearProps: "transform,opacity" }, .1)
		.from(q(".pp-hero-2-wave"), { x: 120, opacity: 0, duration: 1.1 }, .9)
		.from(q(".pp-hero-2-wave-line"), { x: 120, opacity: 0, duration: 1.1 }, 1)
		.from(splash, { scale: .4, opacity: 0, duration: 1.2, ease: "back.out(1.7)" }, 1.1)
		.from(q(".pp-hero-2-subtitle"), { y: 24, opacity: 0, duration: .8 }, .3)
		.from(q(".pp-hero-2-title"), { y: 50, opacity: 0, duration: 1 }, .4)
		// the two words sit close first; the room for the pictures opens between them, then the pictures pop in
		.from(q(".pp-hero-2-avatars"), { width: 0, duration: 1, ease: "power3.inOut", clearProps: "width" }, 1.2)
		.from(area.querySelectorAll(".pp-hero-2-avatar"), { scale: 0, duration: .6, stagger: .12, ease: "back.out(2)" }, 1.7)
		.from(q(".pp-hero-2-text"), { y: 30, opacity: 0, duration: .9 }, .9)
		.from(btn, { y: 30, opacity: 0, duration: .9, clearProps: "opacity,transform,transition" }, 1.05);

	// the splash floats for ever (yPercent, so it never fights the pop-in)
	ppHero2Floats.push(gsap.to(splash, { yPercent: -6, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }));

	// the flower, the u doodle and the @ shape drift for ever
	ppHero2Floats.push(
		gsap.to(q(".pp-hero-2-shape.is-flower"), { y: 22, x: 10, rotation: 18, duration: 4.2, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
		gsap.to(q(".pp-hero-2-shape.is-u"), { y: -20, x: 14, rotation: -10, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
		gsap.to(q(".pp-hero-2-shape.is-at"), { y: 18, x: -16, rotation: 12, duration: 4.8, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true })
	);

	ppHero2First = tl;
}

ppHero2Intro();


/*
	hero-3 (printpro) — only the man changes: the image slides down, the next one slides up (3 images, every 5.5s) with the pager (01 / dots / 03); the text and the cards stay. The intro is played by afterPreloader
*/
function ppHero3Slider() {

	var area = document.querySelector(".pp-hero-3-area");
	var manEl = area && area.querySelector(".pp-hero-3-man");
	if (!manEl) return;

	var reduced = prefersReducedMotion();
	var items = manEl.querySelectorAll(".pp-hero-3-man-item");
	var pager = area.querySelector(".pp-hero-3-pager");
	var dots = pager ? pager.querySelectorAll(".dot") : [];
	var current = pager && pager.querySelector(".num.is-current");
	var lines = pager ? pager.querySelectorAll(".line") : [];
	var index = 0;
	var busy = false;
	var timer = null;
	var hovered = false;

	items[0].classList.add("is-active");

	var go = function (next) {
		if (busy || next === index) return;
		var from = items[index];
		var to = items[next];
		var fromImg = from.querySelector("img");
		var toImg = to.querySelector("img");

		index = next;
		if (current) current.textContent = "0" + (index + 1);
		dots.forEach(function (dot, i) {
			dot.classList.toggle("is-active", i === index);
		});
		lines.forEach(function (line, i) {
			line.classList.toggle("is-long", i === index);
		});

		var swap = function () {
			from.classList.remove("is-active");
			to.classList.add("is-active");
			gsap.set(fromImg, { clearProps: "transform" });
		};

		if (reduced) {
			swap();
			return;
		}

		busy = true;
		gsap.timeline({ onComplete: function () { busy = false; } })
			.to(fromImg, { yPercent: 105, duration: .55, ease: "power2.in" })
			.add(swap)
			.fromTo(toImg, { yPercent: 105 }, { yPercent: 0, duration: .8, ease: "power3.out", clearProps: "transform" });
	};

	var start = function () {
		clearInterval(timer);
		if (reduced) return;
		timer = setInterval(function () {
			if (!hovered) go((index + 1) % items.length);
		}, 5500);
	};

	dots.forEach(function (dot, i) {
		dot.addEventListener("click", function () {
			go(i);
			start();
		});
	});
	area.addEventListener("mouseenter", function () { hovered = true; });
	area.addEventListener("mouseleave", function () { hovered = false; });

	if (reduced) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};
	var btns = q(".pp-hero-3-btns .pp-gn-btn-1");

	// parked behind the preloader, afterPreloader plays it and starts the loop
	gsap.set(btns, { transition: "none" });
	var first = gsap.timeline({ paused: true, defaults: { ease: "power3.out", clearProps: "transform,opacity" } })
		.from(q(".pp-hero-3-circle"), { scale: .6, opacity: 0, duration: 1.2, stagger: .12 }, 0)
		.from(q(".pp-hero-3-subtitle"), { y: 24, opacity: 0, duration: .7 }, .1)
		.from(q(".pp-hero-3-title"), { y: 44, opacity: 0, duration: .9 }, .2)
		.from(q(".pp-hero-3-title .wave"), { scaleX: 0, transformOrigin: "0 50%", duration: .8, ease: "power2.inOut" }, .8)
		.from(q(".pp-hero-3-text"), { y: 30, opacity: 0, duration: .8 }, .4)
		.from(btns, { y: 30, opacity: 0, duration: .8, stagger: .12, clearProps: "opacity,transform,transition" }, .55)
		.from(items[0].querySelector("img"), { yPercent: 105, duration: 1.1 }, .15)
		.from(q(".pp-hero-3-stat"), { x: -60, opacity: 0, duration: .9 }, .6)
		.from(q(".pp-hero-3-product"), { y: 60, opacity: 0, duration: .9 }, .55)
		.from(q(".pp-hero-3-like"), { scale: 0, duration: .6, ease: "back.out(2)" }, 1)
		.from(q(".pp-hero-3-mug"), { y: 60, rotation: -20, opacity: 0, duration: 1 }, .7)
		.from(q(".pp-hero-3-palette"), { y: 40, opacity: 0, duration: .8 }, .9)
		.from(q(".pp-hero-3-pen"), { scale: 0, rotation: -40, duration: .7, ease: "back.out(2)" }, 1.05);

	ppHero3Start = function () {
		first.play();
		start();
	};
}

ppHero3Slider();

// pp-gn-btn-1 — gooey blob hover: 4 blobs rise inside the pill (goo filter, one shared <svg>)
function ppGnBlobButtons() {
	var btns = document.querySelectorAll(".pp-gn-btn-1");
	if (!btns.length || typeof gsap === "undefined" || prefersReducedMotion()) return;

	document.body.insertAdjacentHTML("beforeend",
		'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="pp-goo">' +
		'<feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur"/>' +
		'<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10" result="goo"/>' +
		'<feComposite in="SourceGraphic" in2="goo" operator="atop"/></filter></defs></svg>');

	var HIDE_Y = 170;

	btns.forEach(function (btn) {
		btn.insertAdjacentHTML("afterbegin",
			'<span class="pp-gn-btn-1-inner" aria-hidden="true"><span class="pp-gn-btn-1-blobs">' +
			'<span class="blob"></span><span class="blob"></span><span class="blob"></span><span class="blob"></span></span></span>');

		var wrap = btn.querySelector(".pp-gn-btn-1-blobs");
		var blobs = gsap.utils.toArray(".blob", btn);
		wrap.style.filter = "url(#pp-goo)";
		btn.classList.add("is-blob");

		gsap.set(blobs, { yPercent: HIDE_Y, scale: 1.7, transformOrigin: "50% 50%" });

		var tl = gsap.timeline({
			paused: true,
			onReverseComplete: function () { gsap.set(blobs, { yPercent: HIDE_Y, xPercent: 0 }); }
		});
		var mid = (blobs.length - 1) / 2;

		tl.to(blobs, { yPercent: 0, duration: 0.45, ease: "power3.out", stagger: { each: 0.05, from: "start" } }, 0);
		tl.to(blobs, {
			yPercent: function (i) { return -8 + Math.abs(i - mid) * 2; },
			duration: 0.18, ease: "sine.out", stagger: { each: 0.04, from: "start" }
		}, 0.32);
		tl.to(blobs, {
			yPercent: function (i) { return -3 + Math.abs(i - mid); },
			duration: 0.16, ease: "sine.inOut", stagger: { each: 0.03, from: "start" }
		}, 0.44);
		tl.to(blobs, {
			xPercent: function (i) { return i % 2 === 0 ? -3 : 3; },
			duration: 0.16, ease: "sine.inOut", stagger: { each: 0.03, from: "start" }
		}, 0.44);

		btn.addEventListener("pointerenter", function () { tl.play(); });
		btn.addEventListener("pointerleave", function () { tl.reverse(); });
	});
}

ppGnBlobButtons();





/*
	feature-1 — in view: the cards rise one by one, the corner sparkles grow out of the cards and sway for ever
*/
function ppFeature1Intro() {

	var wrap = document.querySelector(".pp-feature-1-wrap");
	if (!wrap || prefersReducedMotion()) return;

	var items = wrap.querySelectorAll(".pp-feature-1-item");
	var shapes = wrap.querySelectorAll(".pp-feature-1-shape");

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: wrap, start: "top 85%", toggleActions: "play none none none" } })
		.from(items, { y: 50, opacity: 0, duration: .9, stagger: .15 }, 0)
		// each sparkle grows out of its card's corner (blue: top-left, orange: bottom-right), then sways for ever
		.from(shapes, { x: function (i) { return i ? -40 : 40; }, y: function (i) { return i ? -40 : 40; }, scale: 0, opacity: 0, duration: 1, ease: "back.out(1.7)", clearProps: "" }, .6)
		.add(function () {
			gsap.to(shapes, { rotation: 14, y: -5, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: .5 });
		});
}


/*
	service-1 — from 1200px the section pins and the cards slide left as you scroll (a gap on both ends); below, a looping slider; a card opens (dark, with its button) on hover
*/
function ppService1Slider() {

	var area = document.querySelector(".pp-service-1-area");
	var slider = area && area.querySelector(".pp-service-1-slider");
	var track = slider && slider.querySelector(".swiper-wrapper");
	if (!track) return;

	gsap.matchMedia().add({ wide: "(min-width: 1200px)", narrow: "(max-width: 1199px)" }, function (ctx) {

		if (ctx.conditions.wide) {
			if (prefersReducedMotion()) return;

			var dist = function () {
				// scrollWidth can drop the last card's right margin, so the end is measured from the card itself
				var last = track.lastElementChild;
				var end = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(last).marginRight);
				return Math.max(end - slider.clientWidth, 0);
			};

			gsap.fromTo(track, { x: 0 }, {
				x: function () { return -dist(); },
				ease: "none",
				scrollTrigger: {
					trigger: area,
					// a section taller than the screen pins by its bottom, so the cards stay in view
					start: function () { return area.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"; },
					end: function () { return "+=" + dist(); },
					pin: true,
					// measured first, so the triggers made before it (the titles below) count its pin space
					refreshPriority: 1,
					scrub: 1,
					anticipatePin: 1,
					invalidateOnRefresh: true
				}
			});
			return;
		}

		// 7 cards are too few for a loop this wide: the set is doubled
		var copies = Array.prototype.slice.call(track.children).map(function (slide) {
			var copy = slide.cloneNode(true);
			copy.setAttribute("aria-hidden", "true");
			track.appendChild(copy);
			return copy;
		});

		var swiper = new Swiper(slider, {
			loop: true,
			initialSlide: 2,
			centeredSlides: true,
			slidesPerView: "auto",
			spaceBetween: 28,
			speed: 700,
			grabCursor: true,
			autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }
		});

		return function () {
			swiper.destroy(true, true);
			copies.forEach(function (copy) { copy.remove(); });
		};
	});
}


/*
	service-1 — the bg line draws itself when the section comes into view
*/
function ppService1BgDraw() {

	var path = document.querySelector(".pp-service-1-bg-path");
	if (!path || prefersReducedMotion()) return;

	var len = path.getTotalLength();
	gsap.fromTo(path,
		{ strokeDasharray: len, strokeDashoffset: -len }, // negative: draws from the path's end back to its start
		{ strokeDashoffset: 0, duration: 3.2, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset", scrollTrigger: { trigger: ".pp-service-1-area", start: "top 70%", toggleActions: "play none none none" } }
	);
}

/*
	about-1 — in view: the photos slide in from their sides, the sticker and the 15+ card pop, the splash rises, then the text, the features, the list and the button follow (the title is pp-title-print)
*/
function ppAbout1Intro() {

	var area = document.querySelector(".pp-about-1-area");
	var row = area && area.querySelector(".pp-about-1-row");
	if (!row || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: row, start: "top 75%", toggleActions: "play none none none" } })
		.from(q(".pp-about-1-bg"), { opacity: 0, duration: 1.2 }, 0)
		.from(q(".pp-about-1-splash"), { x: 280, y: 280, scale: .6, transformOrigin: "100% 100%", duration: 1.6, ease: "power2.out" }, .2)
		.from(q(".pp-about-1-man"), { x: 90, opacity: 0, duration: 1.1 }, .1)
		.from(q(".pp-about-1-shirts"), { x: -90, opacity: 0, duration: 1.1 }, .3)
		.from(q(".pp-about-1-exp"), { y: 60, opacity: 0, duration: .9 }, .8)
		.from(q(".pp-about-1-sticker"), { scale: 0, rotation: -35, opacity: 0, duration: .9, ease: "back.out(2)", transformOrigin: "50% 50%" }, 1)
		.from(q(".pp-about-1-content .pp-subtitle-1"), { y: 24, opacity: 0, duration: .8 }, .4)
		.from(q(".pp-about-1-text"), { y: 28, opacity: 0, duration: .9 }, .9)
		.from(q(".pp-about-1-feature, .pp-about-1-feature-line"), { y: 30, opacity: 0, duration: .8, stagger: .12 }, 1.05)
		.from(q(".pp-about-1-list-item"), { x: -24, opacity: 0, duration: .7, stagger: .12 }, 1.3)
		.from(q(".pp-about-1-foot > *"), { y: 26, opacity: 0, duration: .8, stagger: .15 }, 1.6);
}

/*
	choose-1 — in view: the picture slides in from the right behind the splash, the tabs follow one by one, the text, the list and the button rise, the logos fade up (the title is pp-title-print)
*/
function ppChoose1Intro() {

	var area = document.querySelector(".pp-choose-1-area");
	var stage = area && area.querySelector(".pp-choose-1-stage");
	if (!stage || prefersReducedMotion()) return;

	var q = function (selector) {
		return stage.querySelectorAll(selector);
	};

	// the tabs and the sticker carry their own css transition / rotate: only opacity and the tab's position are tweened
	gsap.set(q(".pp-choose-1-tab"), { transition: "none" });

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: stage, start: "top 70%", toggleActions: "play none none none" } })
		.from(q(".pp-choose-1-art-wrap"), { x: 90, opacity: 0, duration: 1.2 }, 0)
		.from(q(".pp-choose-1-splash"), { scale: .5, opacity: 0, duration: 1.2, ease: "back.out(1.6)" }, .5)
		.from(q(".pp-choose-1-sticker"), { opacity: 0, duration: .9, clearProps: "opacity" }, 1)
		.from(q(".pp-choose-1-tab"), { x: 70, opacity: 0, duration: .8, stagger: .12, clearProps: "transform,opacity,transition" }, .6)
		.from(q(".pp-choose-1-content .pp-subtitle-1"), { y: 24, opacity: 0, duration: .8 }, .2)
		.from(q(".pp-choose-1-text"), { y: 28, opacity: 0, duration: .9 }, .7)
		.from(q(".pp-choose-1-list-item"), { x: -24, opacity: 0, duration: .7, stagger: .12 }, .9)
		.from(q(".pp-choose-1-content .pp-pr-btn-1"), { y: 26, opacity: 0, duration: .8 }, 1.4)
		.from(q(".pp-choose-1-logos"), { y: 30, opacity: 0, duration: .9 }, 1.2);
}

/*
	about-2 — in view: the bg fades, the paint and waves slide in from the corners, the photo opens from the left, the shapes and the sticker pop, then the text, the list and the button follow (the title is pp-title-print)
*/
function ppAbout2Intro() {

	var area = document.querySelector(".pp-about-2-area");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 65%", toggleActions: "play none none none" } })
		.from(q(".pp-about-2-bg"), { opacity: 0, duration: 1.2 }, 0)
		.from(q(".pp-about-2-paint"), { x: -160, y: 160, opacity: 0, duration: 1.4, ease: "power2.out" }, .2)
		.from(q(".pp-about-2-wave"), { x: 160, y: 120, opacity: 0, duration: 1.4, ease: "power2.out", stagger: .15 }, .3)
		.from(q(".pp-about-2-photo"), { x: -90, opacity: 0, duration: 1.1 }, .1)
		.from(q(".pp-about-2-glass, .pp-about-2-leaf, .pp-about-2-curl, .pp-about-2-drop"), { scale: .6, opacity: 0, duration: 1, stagger: .1 }, .3)
		.from(q(".pp-about-2-swoosh"), { x: -60, opacity: 0, duration: .9 }, .8)
		.from(q(".pp-about-2-ring"), { scale: 0, opacity: 0, duration: .7, ease: "back.out(2)", stagger: .15 }, .9)
		.from(q(".pp-about-2-cap"), { y: 70, opacity: 0, duration: 1 }, .9)
		.from(q(".pp-about-2-sticker"), { scale: 0, rotation: -35, opacity: 0, duration: .9, ease: "back.out(2)", transformOrigin: "50% 50%" }, 1.1)
		.from(q(".pp-about-2-head .pp-subtitle-2"), { y: 24, opacity: 0, duration: .8 }, .4)
		.from(q(".pp-about-2-desc"), { y: 28, opacity: 0, duration: .9 }, .9)
		.from(q(".pp-about-2-item"), { x: 40, opacity: 0, duration: .8, stagger: .15 }, 1.1)
		.from(q(".pp-about-2-bottom > *"), { y: 26, opacity: 0, duration: .8, stagger: .15 }, 1.6);
}

/*
	product-2 — the card slider (4 in view from 1200px, arrows, loops back at the end); the orange mark under it follows the slider
*/
function ppProduct2Slider() {

	var area = document.querySelector(".pp-product-2-area");
	var slider = area && area.querySelector(".pp-product-2-slider");
	if (!slider) return;

	var mark = area.querySelector(".pp-product-2-thumb-bar");

	// the mark is 31.08% of the line, it travels the rest
	var follow = function (swiper) {
		if (mark) mark.style.left = (swiper.progress * (100 - 31.08)) + "%";
	};

	new Swiper(slider, {
		rewind: true,
		slidesPerView: 1.2,
		spaceBetween: 20,
		speed: 700,
		grabCursor: true,
		navigation: { prevEl: area.querySelector(".pp-product-2-arrow.is-prev"), nextEl: area.querySelector(".pp-product-2-arrow.is-next") },
		breakpoints: {
			576: { slidesPerView: 2, spaceBetween: 20 },
			768: { slidesPerView: 2, spaceBetween: 20 },
			992: { slidesPerView: 3, spaceBetween: 20 },
			1200: { slidesPerView: 4, spaceBetween: 20 }
		},
		on: {
			progress: follow,
			init: follow,
			// the slides slide by css transition, so the mark gets the same time (0 while dragging)
			setTransition: function (swiper, duration) {
				if (mark) mark.style.transition = "left " + duration + "ms ease";
			}
		}
	});
}

/*
	portfolio-2 — scrubbed with the scroll (from 1200px): the squares start piled up and tilted, row 2 up over row 1, and settle into the grid as it comes into view
*/
function ppPortfolio2Cards() {

	var grid = document.querySelector(".pp-portfolio-2-grid");
	if (!grid || prefersReducedMotion() || !window.matchMedia("(min-width: 1200px)").matches) return;

	// start offsets in % of a square: x, y, rotation
	var from = [
		[-5, 0, -15],
		[-51, -7, -4],
		[-84, -11, -2],
		[114, -86, 7],
		[64, -81, 8],
		[9, -68, 18]
	];

	var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: grid, start: "top bottom", end: "top 20%", scrub: .6, invalidateOnRefresh: true } });

	gsap.utils.toArray(".pp-portfolio-2-card", grid).forEach(function (card, i) {
		var f = from[i] || [0, 0, 0];

		// explicit end values: the settled state never depends on a cleared inline style
		tl.fromTo(card, { xPercent: f[0], yPercent: f[1], rotation: f[2], scale: .9 }, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, immediateRender: true }, 0);
	});

	// fonts and pictures move the grid: measure the trigger again
	var measure = function () {
		ScrollTrigger.refresh();
	};

	window.addEventListener("load", measure);
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
}

/*
	cta-2 — while the collage is in view, every 3s two random pictures fade out, trade places and fade back in
*/
function ppCta2Pics() {

	var pics = Array.prototype.slice.call(document.querySelectorAll(".pp-cta-2-pic"));
	if (pics.length < 2 || prefersReducedMotion()) return;

	var box = document.querySelector(".pp-cta-2-pics");
	var busy = false;
	var last = "";

	// in view = any part of the collage is on screen (checked on each tick)
	var inView = function () {
		var r = box.getBoundingClientRect();
		return r.bottom > 0 && r.top < window.innerHeight;
	};

	setInterval(function () {
		if (busy || document.hidden || !inView()) return;

		// two different slots, never the same pair twice in a row
		var a, b, key;
		do {
			a = Math.floor(Math.random() * pics.length);
			b = Math.floor(Math.random() * pics.length);
			key = Math.min(a, b) + "-" + Math.max(a, b);
		} while (a === b || key === last);
		last = key;

		var imgA = pics[a].querySelector("img");
		var imgB = pics[b].querySelector("img");
		var srcA = imgA.getAttribute("src");
		var srcB = imgB.getAttribute("src");
		busy = true;

		// one slot at a time: fade out, change src, fade in
		var change = function (im, src) {
			im.style.transition = "opacity .45s ease-in, transform .45s ease-in";
			im.style.opacity = 0;
			im.style.transform = "scale(1.1)";
			setTimeout(function () {
				im.setAttribute("src", src);
				im.style.transition = "none";
				im.offsetWidth;
				im.style.transition = "opacity .7s ease-out, transform .7s ease-out";
				im.style.opacity = 1;
				im.style.transform = "scale(1)";
			}, 460);
			setTimeout(function () { im.style.cssText = ""; }, 1200);
		};

		change(imgA, srcB);
		setTimeout(function () { change(imgB, srcA); }, 1300);
		setTimeout(function () { busy = false; }, 2600);
	}, 3500);
}

/*
	discount-2 — autoplay slider with 6 dots, shared countdown (04d 10h 32m 40s from load)
*/
function ppDiscount2() {

	var area = document.querySelector(".pp-discount-2-area");
	var slider = area && area.querySelector(".pp-discount-2-slider");
	if (!slider) return;

	new Swiper(slider, {
		rewind: true,
		slidesPerView: 1.2,
		spaceBetween: 20,
		speed: 700,
		grabCursor: true,
		autoplay: { delay: 3000, disableOnInteraction: false },
		pagination: { el: area.querySelector(".pp-discount-2-dots"), clickable: true, bulletClass: "pp-discount-2-dot", bulletActiveClass: "is-active" },
		breakpoints: {
			576: { slidesPerView: 2, spaceBetween: 20 },
			768: { slidesPerView: 2, spaceBetween: 20 },
			992: { slidesPerView: 3, spaceBetween: 20 },
			1200: { slidesPerView: 4, spaceBetween: 20 }
		}
	});

	var end = Date.now() + (((4 * 24 + 10) * 60 + 32) * 60 + 40) * 1000;
	var cells = area.querySelectorAll("[data-pp-count]");
	var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
	var tick = function () {
		var t = Math.max(0, Math.floor((end - Date.now()) / 1000));
		var v = { d: Math.floor(t / 86400), h: Math.floor(t % 86400 / 3600), m: Math.floor(t % 3600 / 60), s: t % 60 };
		Array.prototype.forEach.call(cells, function (c) { c.textContent = pad(v[c.getAttribute("data-pp-count")]); });
	};
	tick();
	setInterval(tick, 1000);

}

/*
	testimonial-2 — in view: the heading, then the cards rise one by one
*/
function ppTesti2Intro() {

	var area = document.querySelector(".pp-testi-2-area");
	if (!area || prefersReducedMotion()) return;

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 65%", toggleActions: "play none none none" } })
		.from(area.querySelector(".pp-testi-2-head .pp-subtitle-2"), { y: 24, opacity: 0, duration: .8 }, 0)
		.from(area.querySelectorAll(".pp-testi-2-card"), { y: 60, opacity: 0, duration: 1, stagger: .12 }, .4);
}

/*
	faq-2 — one answer open at a time (the first is open), the contact card slides in from the left
*/
function ppFaq2() {

	var area = document.querySelector(".pp-faq-2-area");
	if (!area) return;

	var items = area.querySelectorAll(".pp-faq-2-item");

	Array.prototype.forEach.call(items, function (item) {
		item.querySelector(".pp-faq-2-q").addEventListener("click", function () {
			var open = !item.classList.contains("is-open");
			Array.prototype.forEach.call(items, function (it) {
				it.classList.remove("is-open");
				it.querySelector(".pp-faq-2-q").setAttribute("aria-expanded", "false");
			});
			if (open) {
				item.classList.add("is-open");
				item.querySelector(".pp-faq-2-q").setAttribute("aria-expanded", "true");
			}
		});
	});

	if (prefersReducedMotion()) return;

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area.querySelector(".pp-faq-2-wrap"), start: "top 80%", toggleActions: "play none none none" } })
		.from(area.querySelector(".pp-faq-2-contact"), { x: -60, opacity: 0, duration: 1 }, 0);
}

/*
	cat-1 (printpro) — the card slider (4 in view from 1200px, arrows, loops back at the end); in view the shapes fade, the heading and the cards rise one by one, the shapes drift for ever (the title is pp-title-print)
*/
function ppCat1Slider() {

	var area = document.querySelector(".pp-cat-1-area");
	var slider = area && area.querySelector(".pp-cat-1-slider");
	if (!slider) return;

	new Swiper(slider, {
		rewind: true,
		slidesPerView: 1.2,
		spaceBetween: 20,
		speed: 700,
		grabCursor: true,
		navigation: { prevEl: area.querySelector(".pp-cat-1-arrow.is-prev"), nextEl: area.querySelector(".pp-cat-1-arrow.is-next") },
		breakpoints: {
			576: { slidesPerView: 2, spaceBetween: 20 },
			768: { slidesPerView: 2, spaceBetween: 30 },
			992: { slidesPerView: 3, spaceBetween: 30 },
			1200: { slidesPerView: 4, spaceBetween: 50 }
		}
	});

	if (prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 70%", toggleActions: "play none none none" } })
		.from(q(".pp-cat-1-shape"), { scale: .6, opacity: 0, duration: 1.2, stagger: .2 }, 0)
		.from(q(".pp-cat-1-head .pp-subtitle-2"), { y: 24, opacity: 0, duration: .8 }, 0)
		.from(q(".pp-cat-1-desc"), { y: 28, opacity: 0, duration: .9 }, .5)
		.from(q(".pp-cat-1-card"), { y: 70, opacity: 0, duration: 1, stagger: .15 }, .5)
		.from(q(".pp-cat-1-arrow"), { scale: 0, opacity: 0, duration: .7, ease: "back.out(2)" }, 1.1)
		// the two shapes drift for ever once they are in
		.add(function () {
			gsap.to(area.querySelector(".pp-cat-1-shape.is-1"), { y: 22, x: 12, rotation: 14, duration: 4.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
			gsap.to(area.querySelector(".pp-cat-1-shape.is-2"), { y: -18, x: -14, rotation: -12, duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
		});
}

/*
	offer-2 (printpro) — in view: the two cards slide in from their own sides, the pictures settle from a zoom, the text and the button rise one by one
*/
function ppOffer2Intro() {

	var area = document.querySelector(".pp-offer-2-area");
	if (!area || prefersReducedMotion()) return;

	var cards = area.querySelectorAll(".pp-offer-2-card");

	cards.forEach(function (card, i) {
		var q = function (selector) {
			return card.querySelectorAll(selector);
		};

		gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" } })
			.from(card, { x: i % 2 ? 90 : -90, opacity: 0, duration: 1.1 }, 0)
			.from(q(".pp-offer-2-img"), { scale: 1.18, duration: 1.6 }, 0)
			.from(q(".pp-offer-2-patch"), { opacity: 0, duration: 1 }, .3)
			.from(q(".pp-offer-2-sub, .pp-offer-2-title, .pp-offer-2-price"), { y: 30, opacity: 0, duration: .8, stagger: .12 }, .45)
			// the button has a css transform transition: it stays off while the button comes in
			.from(q(".pp-offer-2-btn"), { y: 30, opacity: 0, duration: .8, clearProps: "transform,opacity,transition" }, .81);

		gsap.set(card.querySelector(".pp-offer-2-btn"), { transition: "none" });
	});
}

/*
	team-2 (printpro) — in view: the cards rise one by one from left to right
*/
function ppTeam2Cards() {

	var wrap = document.querySelector(".pp-team-2-wrap");
	if (!wrap || prefersReducedMotion()) return;

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: wrap, start: "top 70%", toggleActions: "play none none none" } })
		.from(wrap.querySelectorAll(".pp-team-2-card"), { y: 90, scale: .92, opacity: 0, duration: 1, stagger: .18 }, 0);
}

/*
	team-2 (printpro) — the leaf and the flower drift for ever
*/
function ppTeam2Shapes() {

	var area = document.querySelector(".pp-team-2-area");
	if (!area || prefersReducedMotion()) return;

	gsap.to(area.querySelector(".pp-team-2-shape.is-leaf"), { y: 14, x: 8, rotation: 16, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
	gsap.to(area.querySelector(".pp-team-2-shape.is-flower"), { y: -22, x: -12, rotation: -9, duration: 4.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
}

/*
	price-1 — in view: the text and button rise, the t-shirt slides up, the cards rise one by one, the splash slides out from behind the cards (the title is pp-title-print)
*/
function ppPrice1Intro() {

	var area = document.querySelector(".pp-price-1-area");
	var wrap = area && area.querySelector(".pp-price-1-wrap");
	if (!wrap || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: wrap, start: "top 70%", toggleActions: "play none none none" } })
		.from(q(".pp-price-1-content .pp-subtitle-1"), { y: 24, opacity: 0, duration: .8 }, 0)
		.from(q(".pp-price-1-text"), { y: 28, opacity: 0, duration: .9 }, .5)
		.from(q(".pp-price-1-content .pp-pr-btn-1"), { y: 26, opacity: 0, duration: .8 }, .8)
		.from(q(".pp-price-1-art"), { y: 80, opacity: 0, duration: 1.1 }, .7)
		.from(q(".pp-price-1-card"), { y: 70, opacity: 0, duration: 1, stagger: .2 }, .3)
		.from(q(".pp-price-1-splash"), { x: -220, y: 140, opacity: 0, scale: .7, duration: 1.3, ease: "power3.out" }, 1);
}

/*
	why-1 — in view: the swoosh draws itself, the text and the points rise, the photo opens upward, the cards slide in from their sides, then float in css (the title is pp-title-print)
*/
function ppWhy1Intro() {

	var area = document.querySelector(".pp-why-1-area");
	var row = area && area.querySelector(".pp-why-1-row");
	if (!row || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	var path = area.querySelector(".pp-why-1-bg-path");
	var len = path.getTotalLength();
	gsap.fromTo(path,
		{ strokeDasharray: len, strokeDashoffset: -len },
		{ strokeDashoffset: 0, duration: 3.2, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset", scrollTrigger: { trigger: row, start: "top 75%", toggleActions: "play none none none" } }
	);

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: row, start: "top 75%", toggleActions: "play none none none" }, onComplete: function () { area.querySelector(".pp-why-1-art").classList.add("is-float"); } })
		.from(q(".pp-why-1-content .pp-subtitle-1"), { y: 24, opacity: 0, duration: .8 }, 0)
		.from(q(".pp-why-1-text"), { y: 28, opacity: 0, duration: .9 }, .5)
		.from(q(".pp-why-1-item"), { y: 36, opacity: 0, duration: .8, stagger: .15 }, .8)
		.from(q(".pp-why-1-btn"), { y: 26, opacity: 0, duration: .8 }, 1.3)
		.from(q(".pp-why-1-photo"), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "power2.inOut", clearProps: "clipPath" }, .2)
		.from(q(".pp-why-1-frame"), { opacity: 0, duration: 1 }, .8)
		.from(q(".pp-why-1-bag"), { x: -70, opacity: 0, duration: 1 }, 1)
		.from(q(".pp-why-1-stat"), { y: 50, opacity: 0, duration: 1 }, 1.2)
		.from(q(".pp-why-1-editor"), { x: 80, opacity: 0, duration: 1 }, 1.4);
}

/*
	portfolio-1 — in view: the brush is painted on left to right, its blurred shadow fades up under it
*/
function ppPortfolio1Brush() {

	var brush = document.querySelector(".pp-portfolio-1-brush");
	if (!brush || prefersReducedMotion()) return;

	gsap.timeline({ scrollTrigger: { trigger: brush, start: "top 85%", toggleActions: "play none none none" } })
		.from(brush.querySelector(".pp-portfolio-1-brush-img"), { clipPath: "inset(0% 100% 0% 0%)", scale: .92, duration: 1.6, ease: "power2.inOut", clearProps: "clipPath,transform" }, 0)
		.from(brush.querySelector(".pp-portfolio-1-brush-glow"), { opacity: 0, duration: 1.2, ease: "power2.out", clearProps: "opacity" }, .8);
}

/*
	step-1 — in view: the arc is drawn from its left tip to the right one, the heading and the cards rise one by one, the icons pop (the title is pp-title-print)
*/
function ppStep1Intro() {

	var area = document.querySelector(".pp-step-1-area");
	var list = area && area.querySelector(".pp-step-1-list");
	if (!list || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	// the cards have a css transition on everything: it is off while they move
	gsap.set(q(".pp-step-1-card"), { transition: "none" });

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 60%", toggleActions: "play none none none" } })
		.fromTo(q(".pp-step-1-bg"), { "--pp-step-a": "0deg" }, { "--pp-step-a": "196deg", duration: 2.4, ease: "power2.inOut", clearProps: "--pp-step-a" }, 0)
		.from(q(".pp-step-1-head .pp-subtitle-1"), { y: 24, opacity: 0, duration: .8 }, 0)
		.from(q(".pp-step-1-text"), { y: 28, opacity: 0, duration: .9 }, .5)
		.from(q(".pp-step-1-card"), { y: 70, opacity: 0, duration: 1, stagger: .18, clearProps: "transform,opacity,transition" }, .7)
		.from(q(".pp-step-1-icon"), { scale: 0, rotation: -20, duration: .8, stagger: .18, ease: "back.out(2)" }, 1.1)
		.from(q(".pp-step-1-num"), { scale: 0, opacity: 0, duration: .6, stagger: .18, ease: "back.out(2.4)" }, 1.3);
}

/*
	blog-1 — in view: the sticker peels in from the top right and the splash from the left, the heading and the cards rise one by one, the pictures open upward, the button is last (the title is pp-title-print)
*/
function ppBlog1Intro() {

	var area = document.querySelector(".pp-blog-1-area");
	var grid = area && area.querySelector(".pp-blog-1-grid");
	if (!grid || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	// the cards have a css transition on everything: it is off while they move
	gsap.set(q(".pp-blog-1-card"), { transition: "none" });

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 60%", toggleActions: "play none none none" } })
		.from(q(".pp-blog-1-sticker"), { x: 120, y: -90, opacity: 0, duration: 1.3 }, 0)
		.from(q(".pp-blog-1-splash"), { x: -160, y: 80, opacity: 0, duration: 1.3 }, .2)
		.from(q(".pp-blog-1-dots"), { opacity: 0, duration: 1.2, clearProps: "opacity" }, .4)
		.from(q(".pp-blog-1-head .pp-subtitle-1"), { y: 24, opacity: 0, duration: .8 }, 0)
		.from(q(".pp-blog-1-card"), { y: 80, opacity: 0, duration: 1, stagger: .18, clearProps: "transform,opacity,transition" }, .5)
		.from(q(".pp-blog-1-pic"), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, stagger: .18, ease: "power2.inOut", clearProps: "clipPath" }, .8)
		.from(q(".pp-blog-1-date"), { y: 20, opacity: 0, duration: .7, stagger: .18 }, 1)
		.from(q(".pp-blog-1-foot"), { y: 30, opacity: 0, duration: .8 }, 1.5);
}

/*
	deal-3 — in view: the two mockups slide in from the edges, the text, the countdown pills and the button rise
*/
function ppDeal3Intro() {

	var area = document.querySelector(".pp-deal-3-area");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	// the button has a css transform transition: it stays off while the button comes in
	gsap.set(q(".pp-deal-3-btn"), { transition: "none" });

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 70%", toggleActions: "play none none none" } })
		.from(q(".pp-deal-3-img.is-left"), { x: -200, opacity: 0, duration: 1.3 }, 0)
		.from(q(".pp-deal-3-img.is-right"), { x: 200, opacity: 0, duration: 1.3 }, 0)
		.from(q(".pp-deal-3-content .pp-subtitle-2, .pp-deal-3-title"), { y: 30, opacity: 0, duration: .8, stagger: .12 }, .3)
		.from(q(".pp-deal-3-box"), { y: 40, scale: .8, opacity: 0, duration: .8, stagger: .1, ease: "back.out(1.6)" }, .6)
		.from(q(".pp-deal-3-sep"), { opacity: 0, duration: .6, stagger: .1 }, .8)
		.from(q(".pp-deal-3-btn"), { y: 30, opacity: 0, duration: .8, clearProps: "transform,opacity,transition" }, 1.1);
}


/*
	footer-1 is-3 — in view: the photo fades in and the glass card rises (its content stays still); the big word drops in letter by letter and bounces
*/
function ppFooter3Intro() {

	var area = document.querySelector(".pp-footer-1-area.is-3");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelectorAll(selector);
	};

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: area, start: "top 75%", toggleActions: "play none none none" } })
		.from(q(".pp-footer-1-bg"), { opacity: 0, duration: 1.4, clearProps: "opacity" }, 0)
		.from(q(".pp-footer-1-card"), { y: 80, opacity: 0, duration: 1 }, .3);

	// the big word sits at the foot of the page: its own trigger; every letter drops from above and bounces on the baseline
	var word = area.querySelector(".pp-footer-1-word");
	if (!word) return;

	word.innerHTML = word.textContent.split("").map(function (ch) {
		return '<span style="display:inline-block">' + ch + "</span>";
	}).join("");

	gsap.from(word.children, {
		yPercent: -160,
		rotation: function (i) { return i % 2 ? 14 : -14; },
		opacity: 0,
		duration: 1.2,
		stagger: .09,
		ease: "bounce.out",
		clearProps: "transform,opacity",
		scrollTrigger: { trigger: word, start: "top 92%", toggleActions: "play none none none" }
	});
}


/*
	cta-1 — in view: the colour splash grows out of its corner, the words and the button follow, the products grow up from the box edge last
*/
function ppCta1Intro() {

	var box = document.querySelector(".pp-cta-1-box");
	if (!box || prefersReducedMotion()) return;

	var q = function (selector) {
		return box.querySelectorAll(selector);
	};

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" }, scrollTrigger: { trigger: box, start: "top 80%", toggleActions: "play none none none" } })
		.from(q(".pp-cta-1-bg-waves"), { scale: 1.15, duration: 1.6 }, 0)
		.from(q(".pp-cta-1-splash"), { scale: .3, opacity: 0, transformOrigin: "0% 0%", duration: 1.2, ease: "back.out(1.5)" }, .3)
		.from(q(".pp-cta-1-title"), { y: 36, opacity: 0, duration: .9 }, .5)
		.from(q(".pp-cta-1-text"), { y: 30, opacity: 0, duration: .9 }, .7)
		.from(q(".pp-cta-1-btn"), { y: 30, opacity: 0, duration: .8 }, .9)
		// grows from the box's bottom edge, so it never slides out below the box and gets cut by the footer
		.from(q(".pp-cta-1-main"), { scale: .75, opacity: 0, transformOrigin: "50% 100%", duration: 1.3 }, .6);
}









/*
	product-1 — the tabs filter the cards by data-cat
*/
function ppProduct1Tabs() {

	var tabs = document.querySelectorAll(".pp-product-1-tab");
	var cards = document.querySelectorAll(".pp-product-1-card");
	if (!tabs.length) return;

	tabs.forEach(function (tab) {
		tab.addEventListener("click", function () {
			var filter = tab.getAttribute("data-filter");

			tabs.forEach(function (other) {
				other.classList.toggle("is-active", other === tab);
			});

			cards.forEach(function (card) {
				card.hidden = card.getAttribute("data-cat").split(" ").indexOf(filter) < 0;
			});
		});
	});
}

ppProduct1Tabs();


/*
	choose-1 — the tabs switch the picture
*/
function ppChoose1Tabs() {

	var tabs = document.querySelectorAll(".pp-choose-1-tab");
	var panels = document.querySelectorAll(".pp-choose-1-panel");
	if (!tabs.length) return;

	var index = 0;
	var timer = null;
	var visible = false;

	function show(i) {
		index = i;
		var id = tabs[i].getAttribute("data-tab");

		tabs.forEach(function (other, n) {
			other.classList.toggle("is-active", n === i);
		});

		panels.forEach(function (panel) {
			panel.classList.toggle("is-active", panel.getAttribute("data-panel") === id);
		});
	}

	// every 3s the next tab; a click restarts the 3s
	function play() {
		clearInterval(timer);
		timer = null;
		if (visible && !document.hidden && !prefersReducedMotion()) {
			timer = setInterval(function () {
				show((index + 1) % tabs.length);
			}, 3000);
		}
	}

	tabs.forEach(function (tab, i) {
		tab.addEventListener("click", function (e) {
			e.preventDefault();
			show(i);
			play();
		});
	});

	// runs only while the section is in view
	new IntersectionObserver(function (entries) {
		visible = entries[0].isIntersecting;
		play();
	}).observe(document.querySelector(".pp-choose-1-area"));

	document.addEventListener("visibilitychange", play);
}

ppChoose1Tabs();

/* choose-1 — over 1920 the picture grows with the screen so the blue shape never ends */
function ppChoose1Fit() {

	var area = document.querySelector(".pp-choose-1-area");
	if (!area) return;

	function fit() {
		var w = area.clientWidth;
		if (w > 1920) {
			area.style.setProperty("--pp-choose-s", w / 1920);
		} else {
			area.style.removeProperty("--pp-choose-s");
		}
	}

	fit();
	window.addEventListener("resize", fit);
}

ppChoose1Fit();


/*
	portfolio-1 — drag the project grid sideways
*/
function ppPortfolio1Drag() {

	var box = document.querySelector(".pp-portfolio-1-scroll");
	if (!box) return;

	var startX = 0;
	var startLeft = 0;
	var down = false;
	var moved = false;

	box.addEventListener("pointerdown", function (e) {
		if (e.pointerType !== "mouse" || box.scrollWidth <= box.clientWidth) return;
		down = true;
		moved = false;
		startX = e.clientX;
		startLeft = box.scrollLeft;
	});

	window.addEventListener("pointermove", function (e) {
		if (!down) return;
		var dx = e.clientX - startX;
		if (Math.abs(dx) > 5) {
			moved = true;
			box.classList.add("is-drag");
		}
		box.scrollLeft = startLeft - dx;
	});

	window.addEventListener("pointerup", function () {
		down = false;
		box.classList.remove("is-drag");
	});

	// a drag is not a click on a project
	box.addEventListener("click", function (e) {
		if (moved) e.preventDefault();
	}, true);

	box.addEventListener("dragstart", function (e) {
		e.preventDefault();
	});
}

ppPortfolio1Drag();


/*
	testi-1 — the small faces switch the testimonial and the big photo; it also goes to the next one by itself every 4s (paused on hover, off the screen and in a hidden tab)
*/
function ppTesti1Switch() {

	var links = document.querySelectorAll(".pp-testi-1-thumb");
	if (!links.length) return;

	var area = document.querySelector(".pp-testi-1-area");
	var items = document.querySelectorAll(".pp-testi-1-item");
	var photos = document.querySelectorAll(".pp-testi-1-photo-item");
	var busy = false;
	var timer = null;
	var hovered = false;
	var visible = false;

	function goTo(id) {
		if (busy) return;
		busy = true;

		// the half discs swell once
		var left = document.querySelector(".pp-testi-1-left");
		left.classList.remove("is-switch");
		void left.offsetWidth;
		left.classList.add("is-switch");
		setTimeout(function () { left.classList.remove("is-switch"); }, 1100);

		// the old text lifts away first (is-out), then the new one rises
		items.forEach(function (item) {
			var on = item.getAttribute("data-index") === id;
			if (item.classList.contains("is-active")) {
				item.classList.add("is-out");
				setTimeout(function () { item.classList.remove("is-out"); }, 350);
			}
			item.classList.toggle("is-active", on);
		});

		photos.forEach(function (photo) {
			photo.classList.toggle("is-active", photo.getAttribute("data-index") === id);
		});

		setTimeout(function () { busy = false; }, 1000);
	}

	function next() {
		var list = Array.prototype.slice.call(items);
		var at = list.findIndex(function (item) { return item.classList.contains("is-active"); });
		goTo(list[(at + 1) % list.length].getAttribute("data-index"));
	}

	// runs only while the slider is on the screen, the tab is open and the mouse is not over it
	function sync() {
		clearInterval(timer);
		timer = null;
		if (visible && !hovered && !document.hidden && !prefersReducedMotion()) timer = setInterval(next, 4000);
	}

	links.forEach(function (link) {
		link.addEventListener("click", function (e) {
			e.preventDefault();
			goTo(link.getAttribute("data-goto"));
			sync();
		});
	});

	if (!area) return;

	area.addEventListener("mouseenter", function () { hovered = true; sync(); });
	area.addEventListener("mouseleave", function () { hovered = false; sync(); });
	document.addEventListener("visibilitychange", sync);
	new IntersectionObserver(function (entries) {
		visible = entries[0].isIntersecting;
		sync();
	}, { threshold: .3 }).observe(area);
}

ppTesti1Switch();


/*
	sec-title-1 — a section title is letterpress-stamped on scroll: each word drops in with a wet ink blur, then the ink bar is rolled
*/
function ppTitlePrint() {

	if (prefersReducedMotion()) return;

	gsap.utils.toArray(".pp-title-print").forEach(function (title) {

		var split = new SplitText(title, { type: "words", wordsClass: "pp-title-print-word" });
		var bars = title.querySelectorAll(".has-line");

		var tl = gsap.timeline({
			scrollTrigger: { trigger: title, start: "top 88%", toggleActions: "play none none none" },
			// plain text comes back, so a resize re-wraps it
			onComplete: function () {
				split.revert();
				gsap.set(bars, { clearProps: "--pp-ink" });
			}
		});

		tl.from(split.words, {
			scale: 1.2,
			y: "-0.04em",
			opacity: 0,
			filter: "blur(7px)",
			transformOrigin: "50% 60%",
			duration: .8,
			stagger: .1,
			ease: "expo.out"
		}, 0);

		if (bars.length) tl.fromTo(bars, { "--pp-ink": 0 }, { "--pp-ink": 1, duration: .9, ease: "power2.inOut" }, ">-.4");
	});
}

ppTitlePrint();


/*
	hero-1 — after the preloader, like a clip: the sky settles, the traveler rises, the plane, the paraglider and the balloon fly in, the words follow, the booking card is last
*/
function ttHero1Intro() {

	var area = document.querySelector(".tt-hero-1-area");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelector(selector);
	};

	var bg = q(".tt-hero-1-bg");
	var bgCloud = q(".tt-hero-1-bg-cloud");
	var man = q(".tt-hero-1-man");
	var plane = q(".tt-hero-1-plane");
	var glider = q(".tt-hero-1-parachute-1");
	var balloon = q(".tt-hero-1-parachute-2");
	var clouds = q(".tt-hero-1-clouds");
	var subtitle = q(".tt-hero-1-content .tt-subtitle-1");
	var lines = area.querySelectorAll(".tt-hero-1-title .wa-split-line");
	var text = q(".tt-hero-1-content .tt-p-1");
	var btn = q(".tt-hero-1-btn");
	var btnIcon = q(".tt-hero-1-btn .icon");
	var booking = q(".tt-hero-1-booking");
	var tabs = area.querySelectorAll(".tt-hero-1-tab");

	// from-tweens park the parts behind the preloader, afterPreloader plays the timeline
	var tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

	// the button and the tabs have a css transition (hover): it stays off while they fly in, or GSAP reads a half-way value and they stay hidden
	var moved = [btn, btnIcon].concat(Array.prototype.slice.call(tabs));
	gsap.set(moved, { transition: "none" });

	tl.from(bg, { scale: 1.15, duration: 3, ease: "power2.out" }, 0)
		.from(bgCloud, { x: 140, opacity: 0, duration: 2, ease: "power2.out" }, .1)
		.from(man, { y: 90, scale: 1.05, opacity: 0, transformOrigin: "50% 100%", duration: 1.5 }, .2)
		.from(clouds, { y: 120, opacity: 0, duration: 1.8 }, .3)
		.from(subtitle, { clipPath: "inset(0 100% 0 0)", x: -12, duration: .9, ease: "power2.out" }, .35)
		.from(lines, { yPercent: 110, duration: 1.1, stagger: .14, ease: "power4.out" }, .45)
		.from(plane, { x: -700, y: 160, rotation: -14, opacity: 0, duration: 2.2, ease: "power2.out" }, .5)
		.from(glider, { x: -260, y: -160, rotation: -10, opacity: 0, duration: 2.4, ease: "power2.out" }, .6)
		.from(balloon, { y: 260, opacity: 0, duration: 2.6, ease: "power2.out" }, .7)
		.from(text, { y: 24, opacity: 0, duration: .9 }, .95)
		.from(btn, { y: 28, scale: .94, opacity: 0, duration: .9 }, 1.1)
		.from(btnIcon, { rotation: -180, duration: 1, ease: "back.out(1.4)" }, 1.2)
		.from(booking, { y: 90, opacity: 0, duration: 1.2 }, 1.2)
		.from(tabs, { y: 14, opacity: 0, duration: .6, stagger: .08 }, 1.7);

	tl.eventCallback("onComplete", function () {
		gsap.set(moved, { clearProps: "transition" });
	});

	// once in, they drift for ever (yPercent / xPercent, so they never fight the fly-in)
	function drift(target, vars) {
		ttHero1Floats.push(gsap.to(target, Object.assign({ ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }, vars)));
	}

	drift(plane, { yPercent: -10, duration: 2.6 });
	drift(glider, { yPercent: -7, xPercent: 4, duration: 3.4 });
	drift(balloon, { yPercent: -8, duration: 3 });
	drift(clouds, { xPercent: 1.5, duration: 3 });
	drift(bgCloud, { xPercent: -3, duration: 4 });

	ttHero1First = tl;
}


/*
	hero-2 — after the preloader: the doodles and the cloud slide in, the word rises, the plane flies in, the travelers rise; then the cloud and the plane drift and the boat rocks for ever
*/
function ttHero2Intro() {

	var area = document.querySelector(".tt-hero-2-area");
	if (!area || prefersReducedMotion()) return;

	var q = function (selector) {
		return area.querySelector(selector);
	};

	var shape = q(".tt-hero-2-bg-shape");
	var word = q(".tt-hero-2-word");
	var cloud = q(".tt-hero-2-cloud");
	var plane = q(".tt-hero-2-plane");
	var people = q(".tt-hero-2-people");
	if (!people) return;
	var subtitle = q(".tt-hero-2-content .tt-subtitle-1");
	var title = q(".tt-hero-2-title");
	var text = q(".tt-hero-2-content .tt-p-1");
	var btn = q(".tt-hero-2-content .btn-elm");
	var btnIcon = q(".tt-hero-2-btn .icon");
	var booking = q(".tt-hero-2-booking");
	var titleSplit = new SplitText(title, { type: "words" });
	var titleWords = titleSplit.words;

	// from-tweens park the parts behind the preloader, afterPreloader plays the timeline
	var tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

	// the arrow circle has a css transition and a hover transform: the transition stays off while it turns in, and its inline transform is cleared after, or it beats the hover
	gsap.set(btnIcon, { transition: "none" });

	tl.from(subtitle, { clipPath: "inset(0 100% 0 0)", x: -12, duration: .9, ease: "power2.out" }, .3)
		.from(titleWords, { y: 50, opacity: 0, duration: 1, stagger: .08 }, .4)
		.from(text, { y: 30, opacity: 0, duration: .9 }, .9)
		.from(btn, { y: 30, opacity: 0, duration: .9, clearProps: "opacity,transform" }, 1.05)
		.from(btnIcon, { rotation: -180, duration: 1, ease: "back.out(1.4)", clearProps: "transform,transition" }, 1.15)
		.from(booking, { y: 60, opacity: 0, duration: 1.2 }, 1.2)
		.from(shape, { x: -140, opacity: 0, duration: 2, ease: "power2.out" }, .1)
		.from(cloud, { x: 140, opacity: 0, duration: 2, ease: "power2.out" }, .1)
		// the boat glides in from under the arch (the arch clips it) swaying all the way (the rocking below starts with it)
		.from(people, { y: function () { return people.offsetHeight * .95; }, duration: 2.6, ease: "power2.out" }, .2)
		// the word fades up once the boat is in
		.from(word, { y: 50, opacity: 0, duration: 1.2, ease: "power3.out" }, 2.7)
		// the plane faces left: it flies in from the right edge, climbing
		.from(plane, { x: 600, y: 140, rotation: 8, opacity: 0, duration: 2.2, ease: "power2.out" }, .5);

	// once in, they move for ever (yPercent / xPercent / rotation, so they never fight the fly-in)
	function drift(target, vars) {
		ttHero2Floats.push(gsap.to(target, Object.assign({ ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }, vars)));
	}

	drift(plane, { yPercent: -10, duration: 2.6 });
	drift(cloud, { xPercent: -6, duration: 4 });

	// it rocks on the water from the first frame of the entry and for ever: it rolls about its foot and heaves up and down, two beats that never line up.
	// It only sinks below its resting place (heave 2 to 3% = 11 to 17px down, roll +-1deg lifts an edge 10px at most), so the video never shows under it at the foot of the arch
	gsap.set(people, { transformOrigin: "50% 100%" });
	var roll = gsap.timeline({ paused: true })
		.to(people, { rotation: 1, duration: 1, ease: "sine.inOut" })
		.to(people, { rotation: -1, duration: 2, ease: "sine.inOut", yoyo: true, repeat: -1 });
	var heave = gsap.timeline({ paused: true })
		.to(people, { yPercent: 3, duration: .9, ease: "sine.inOut" })
		.to(people, { yPercent: 2, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
	tl.call(function () {
		roll.play();
		heave.play();
	}, null, .2);

	tl.eventCallback("onComplete", function () {
		gsap.set([text, booking], { clearProps: "opacity,transform" });
		// the plain title comes back, so a resize re-wraps it
		titleSplit.revert();
	});

	ttHero2First = tl;
}


/*
	hero-3 — after the preloader: the video settles, the badge spins in, the booking card is last (the title is wa_text_effect, parked by data-wa-text-wait)
*/
function ttHero3Intro() {

	var area = document.querySelector(".tt-hero-3-area");
	if (!area) return;

	// the selects of the card are nice-selects
	if ($.fn.niceSelect) $(area.querySelectorAll(".tt-hero-3-card select")).niceSelect();

	if (prefersReducedMotion()) return;

	var video = area.querySelector(".tt-hero-3-video");
	var badge = area.querySelector(".tt-hero-3-badge");
	var card = area.querySelector(".tt-hero-3-card");
	var pill = area.querySelector(".tt-hero-3-pill");
	var avatars = area.querySelector(".tt-hero-3-avatars");
	var plane = area.querySelector(".tt-hero-3-plane");
	var avatarsGap = parseFloat(getComputedStyle(avatars).fontSize) * .3;

	// from-tweens park the parts behind the preloader, afterPreloader plays the timeline
	var tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

	// the pictures of the title wait for its wipe (2s, it masks the title till then): they pop in one after the other, the plane climbs last
	tl.from(pill, { scale: 0, rotation: -20, duration: 1.1, ease: "back.out(2)", clearProps: "transform" }, 1.8)
		// World's and Natural stand side by side (the avatars take no room, the negative margins cancel the two gaps of 0.3em), then the pictures open between them and push them apart
		.from(avatars, { width: 0, marginLeft: -avatarsGap, marginRight: -avatarsGap, opacity: 0, duration: 1.3, ease: "power3.inOut", clearProps: "width,marginLeft,marginRight,opacity" }, 1.95)
		.from(plane, { x: -70, y: 150, rotation: 14, opacity: 0, duration: 1.4, ease: "power3.out", clearProps: "transform,opacity" }, 2.1)
		.from(video, { scale: 1.12, duration: 2.2, ease: "power2.out" }, .1)
		.from(badge, { scale: 0, rotation: -120, opacity: 0, duration: 1.2, ease: "back.out(1.4)", clearProps: "transform,opacity" }, .9)
		.from(card, { y: 80, opacity: 0, duration: 1.2, clearProps: "opacity,transform" }, 1);

	// once in, the plane hovers for ever (yPercent, so it never fights the climb)
	tl.eventCallback("onComplete", function () {
		gsap.to(plane, { yPercent: -8, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
	});

	ttHero3First = tl;
}


/*
	contact-3 — the photo grows from a rounded frame to the full width as the section scrolls in, settling from a zoom (scrubbed)
*/
function ttContact3Intro() {

	var area = document.querySelector(".tt-contact-3-area");
	var bg = area && area.querySelector(".tt-contact-3-bg");
	if (!bg || prefersReducedMotion()) return;

	var side = window.innerWidth < 768 ? "6%" : "20%";

	gsap.fromTo(bg,
		{ clipPath: "inset(14% " + side + " 24% " + side + " round 32px)", scale: 1.18 },
		{ clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1, ease: "none", scrollTrigger: { trigger: area, start: "top 92%", end: "top 18%", scrub: 1 } }
	);
}


/*
	contact-3 — the select of the form is a nice-select
*/
function ttContact3Select() {
	if ($.fn.niceSelect) $(".tt-contact-3-form select").niceSelect();
}


/*
	hero-1 booking card — the selects are nice-selects, the tabs switch (the first field follows the tab)
*/
function ttHero1Booking() {

	var card = document.querySelector(".tt-hero-1-booking");
	if (!card) return;

	var selects = card.querySelectorAll("select");
	if ($.fn.niceSelect) $(selects).niceSelect();

	var tabs = card.querySelectorAll(".tt-hero-1-tab");
	var label = card.querySelector(".tt-hero-1-field .tt-label-3");
	var first = card.querySelector(".tt-hero-1-field select");

	Array.prototype.forEach.call(tabs, function (tab) {
		tab.addEventListener("click", function () {
			if (tab.classList.contains("is-active")) return;

			Array.prototype.forEach.call(tabs, function (other) {
				other.classList.toggle("is-active", other === tab);
				other.setAttribute("aria-selected", other === tab ? "true" : "false");
			});

			// Hotels: the city, Flights: where to fly, Rentals: where to pick the car up
			label.textContent = tab.getAttribute("data-label");
			first.options[0].textContent = tab.getAttribute("data-placeholder");
			first.selectedIndex = 0;
			if ($.fn.niceSelect) $(first).niceSelect("update");
		});
	});
}


/*
	destination-1 — the plane flies along the dotted line for ever, turning with it (the line is the one of the markup, in its 1920 x 540 box)
*/
function ttDesti1Plane() {

	var area = document.querySelector(".tt-desti-1-area");
	var path = area && area.querySelector(".tt-desti-1-route-path");
	var plane = area && area.querySelector(".tt-desti-1-plane");
	if (!path || !plane || prefersReducedMotion()) return;

	var length = path.getTotalLength();
	var run = { p: 0 };

	plane.style.transform = "none";
	gsap.set(plane, { xPercent: -50, yPercent: -50 });

	// the line is drawn from the right edge to the left one, the plane goes the other way: up from the left foot, over the loop, out to the right
	function fly() {
		var s = length * (1 - run.p);
		var at = path.getPointAtLength(s);
		var ahead = path.getPointAtLength(Math.max(s - 2, 0));

		gsap.set(plane, {
			left: (at.x / 1920 * 100) + "%",
			top: ((at.y + 110) / 540 * 100) + "%",
			rotation: Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180 / Math.PI,
			// soft in and out at the ends of the line
			opacity: Math.min(run.p / .03, (1 - run.p) / .03, 1)
		});
	}

	fly();

	var tween = gsap.to(run, { p: 1, duration: 26, ease: "none", repeat: -1, paused: true, onUpdate: fly });

	// it flies only while the section is on the screen
	var trigger = ScrollTrigger.create({
		trigger: area,
		start: "top bottom",
		end: "bottom top",
		onToggle: function (self) {
			tween.paused(!self.isActive);
		}
	});

	tween.paused(!trigger.isActive);
}


/*
	destination-1 — the cards slide: 4 on a wide page, 3, 2, and one with a peek of the next on the phone; the arrows loop it
*/
function ttDesti1Slider() {

	if (!document.querySelector(".tt-desti-1-slider .swiper-wrapper")) return;

	new Swiper(".tt-desti-1-slider", {
		loop: true,
		speed: 700,
		spaceBetween: 13,
		slidesPerView: 1.15,
		grabCursor: true,
		// keeps going after a drag or an arrow, stops while the pointer is on it
		autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
		// marks the slides inside the container (swiper-slide-visible), the css hides the others
		watchSlidesProgress: true,
		navigation: {
			prevEl: ".tt-desti-1-prev",
			nextEl: ".tt-desti-1-next"
		},
		breakpoints: {
			576: { slidesPerView: 2 },
			992: { slidesPerView: 3 },
			1200: { slidesPerView: 4 }
		}
	});
}


/*
	destination-2 — the plane flies along the dashed line for ever, turning with it (the line is the one of the markup, in its 1920 x 945 box)
*/
function ttDesti2Plane() {

	var area = document.querySelector(".tt-desti-2-area");
	var path = area && area.querySelector(".tt-desti-2-route-path");
	var plane = area && area.querySelector(".tt-desti-2-plane");
	if (!path || !plane || prefersReducedMotion()) return;

	var length = path.getTotalLength();
	var run = { p: 0 };

	gsap.set(plane, { xPercent: -50, yPercent: -50 });

	// the line is drawn from the right edge to the left one, the plane goes the other way: up from the left foot, over the arch, down to the right
	function fly() {
		var s = length * (1 - run.p);
		var at = path.getPointAtLength(s);
		var ahead = path.getPointAtLength(Math.max(s - 2, 0));

		gsap.set(plane, {
			left: (at.x / 1920 * 100) + "%",
			top: (at.y / 945 * 100) + "%",
			rotation: Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180 / Math.PI,
			// soft in and out at the ends of the line
			opacity: Math.min(run.p / .03, (1 - run.p) / .03, 1)
		});
	}

	fly();

	var tween = gsap.to(run, { p: 1, duration: 30, ease: "none", repeat: -1, paused: true, onUpdate: fly });

	// it flies only while the section is on the screen
	var trigger = ScrollTrigger.create({
		trigger: area,
		start: "top bottom",
		end: "bottom top",
		onToggle: function (self) {
			tween.paused(!self.isActive);
		}
	});

	tween.paused(!trigger.isActive);
}


/*
	destination-2 — the balloon rises into place with a springy stop when it comes into view, then floats for ever (from 1200px, where it is shown; floats only in view)
*/
function ttDesti2Balloon() {

	var balloon = document.querySelector(".tt-desti-2-balloon");
	if (!balloon || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {
		var shown = false;

		// three different lengths, so it never repeats the same figure; they wait for the entry (same properties)
		var floats = [
			gsap.to(balloon, { y: -16, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(balloon, { x: 9, duration: 4.4, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(balloon, { rotation: 3, duration: 3.8, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true })
		];

		var view = ScrollTrigger.create({
			trigger: balloon,
			start: "top bottom",
			end: "bottom top",
			onToggle: function (self) {
				floats.forEach(function (t) { (self.isActive && shown) ? t.play() : t.pause(); });
			}
		});

		gsap.from(balloon, {
			y: 150,
			x: -24,
			rotation: -10,
			opacity: 0,
			duration: 1.6,
			ease: "back.out(1.4)",
			clearProps: "transform,opacity",
			scrollTrigger: { trigger: balloon, start: "top 88%", toggleActions: "play none none none" },
			onComplete: function () {
				shown = true;
				if (view.isActive) floats.forEach(function (t) { t.play(); });
			}
		});
	});
}


/*
	sketches (package-2, about-2) — a sketch rises into place with a springy stop when it comes into view, then floats for ever (floats only in view);
	n makes each one's floats a bit longer than the last. Relative values (+= / -=), because the css may turn it over (the mountain of package-2: rotate 180)
*/
function ttShapeIn(shape, n) {

	if (!shape) return;
	var shown = false;

	var floats = [
		gsap.to(shape, { y: "-=" + (12 + n * 3), duration: 3 + n * .5, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
		gsap.to(shape, { x: "+=" + (7 + n * 2), duration: 4.2 + n * .4, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
		gsap.to(shape, { rotation: "+=" + (2.5 + n * .5), duration: 3.6 + n * .6, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true })
	];

	var view = ScrollTrigger.create({
		trigger: shape,
		start: "top bottom",
		end: "bottom top",
		onToggle: function (self) {
			floats.forEach(function (t) { (self.isActive && shown) ? t.play() : t.pause(); });
		}
	});

	gsap.from(shape, {
		y: "+=150",
		x: "-=24",
		rotation: "-=10",
		opacity: 0,
		duration: 1.6,
		ease: "back.out(1.4)",
		clearProps: "opacity",
		scrollTrigger: { trigger: shape, start: "top 88%", toggleActions: "play none none none" },
		onComplete: function () {
			shown = true;
			if (view.isActive) floats.forEach(function (t) { t.play(); });
		}
	});
}


/*
	package-2 — the balloons, the mountain and the signpost (from 1400px, 1200px for the signpost: the css hides them below)
*/
function ttPackage2Shapes() {

	var area = document.querySelector(".tt-package-2-area");
	if (!area || prefersReducedMotion()) return;

	var mm = gsap.matchMedia();

	mm.add("(min-width: 1400px)", function () {
		ttShapeIn(area.querySelector(".tt-package-2-shape.is-1"), 0);
		ttShapeIn(area.querySelector(".tt-package-2-shape.is-2"), 1);
	});

	mm.add("(min-width: 1200px)", function () {
		ttShapeIn(area.querySelector(".tt-package-2-shape.is-3"), 2);
	});
}


/*
	about-2 — the plane and its path (from 1400px, where the css shows it)
*/
function ttAbout2Shape() {

	var shape = document.querySelector(".tt-about-2-shape");
	if (!shape || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1400px)", function () {
		ttShapeIn(shape, 3);
	});
}


/*
	faq-2 — the art when it comes into view: the island zooms in, the tree comes in from the right and sways about its right bottom corner, the clouds come in from the left and drift, all for ever (only in view)
*/
function ttFaq2Art() {

	var area = document.querySelector(".tt-faq-2-area");
	if (!area || prefersReducedMotion()) return;

	var mm = gsap.matchMedia();

	// the clouds: from the left edge, then they drift to and fro (the second one with other lengths); the drift waits for the entry (same x) and runs only in view
	mm.add("(min-width: 576px)", function () {
		area.querySelectorAll(".tt-faq-2-cloud").forEach(function (cloud, i) {
			var shown = false;
			var floats = [
				gsap.to(cloud, { x: "+=" + (i ? -34 : 40), duration: 6 + i * 1.7, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
				gsap.to(cloud, { y: "-=" + (i ? 12 : 10), duration: 4.3 + i * 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true })
			];

			var view = ScrollTrigger.create({
				trigger: cloud,
				start: "top bottom",
				end: "bottom top",
				onToggle: function (self) {
					floats.forEach(function (t) { (self.isActive && shown) ? t.play() : t.pause(); });
				}
			});

			gsap.from(cloud, {
				x: "-=420",
				opacity: 0,
				duration: 2.2,
				ease: "power2.out",
				clearProps: "opacity",
				scrollTrigger: { trigger: cloud, start: "top 90%", toggleActions: "play none none none" },
				onComplete: function () {
					shown = true;
					if (view.isActive) floats.forEach(function (t) { t.play(); });
				}
			});
		});
	});

	// the island and the tree are shown from 1200px (the css hides them below)
	mm.add("(min-width: 1200px)", function () {
		var island = area.querySelector(".tt-faq-2-island-img");
		var tree = area.querySelector(".tt-faq-2-tree");

		// the island is the one that blends (darken), so it is the one that moves; its own foot-fade stays where it is
		if (island) {
			gsap.from(island, { scale: .55, opacity: 0, transformOrigin: "50% 100%", duration: 1.8, ease: "power3.out", clearProps: "opacity", scrollTrigger: { trigger: area.querySelector(".tt-faq-2-island"), start: "top 92%", toggleActions: "play none none none" } });
		}

		if (tree) {
			var shown = false;
			gsap.set(tree, { transformOrigin: "100% 100%" });

			// the foot (right bottom corner) stays, the top and the left sway about it
			var sway = gsap.timeline({ paused: true })
				.to(tree, { rotation: 2.2, duration: 1.7, ease: "sine.inOut" })
				.to(tree, { rotation: -2.2, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 });

			var view = ScrollTrigger.create({
				trigger: tree,
				start: "top bottom",
				end: "bottom top",
				onToggle: function (self) {
					(self.isActive && shown) ? sway.play() : sway.pause();
				}
			});

			gsap.from(tree, {
				x: "+=260",
				opacity: 0,
				duration: 1.8,
				ease: "power3.out",
				clearProps: "opacity",
				scrollTrigger: { trigger: tree, start: "top 88%", toggleActions: "play none none none" },
				// the sway starts with the entry (rotation and x do not clash), so it comes in swaying
				onStart: function () {
					shown = true;
					if (view.isActive) sway.play();
				}
			});
		}
	});
}


/*
	about-2 — the three photos start piled up in the middle of their box, small, and spread out to their places when they come into view
*/
function ttAbout2Imgs() {

	var media = document.querySelector(".tt-about-2-media");
	var imgs = media ? media.querySelectorAll(".tt-about-2-img") : [];
	if (!imgs.length || prefersReducedMotion()) return;

	// the way from each photo to the middle of the box (measured again on every refresh); their places come from the css and are put back by clearProps
	var toMiddle = function (axis) {
		return function (i, el) {
			var m = media.getBoundingClientRect();
			var r = el.getBoundingClientRect();
			return axis === "x" ? m.left + m.width / 2 - (r.left + r.width / 2) : m.top + m.height / 2 - (r.top + r.height / 2);
		};
	};

	gsap.from(imgs, {
		x: toMiddle("x"),
		y: toMiddle("y"),
		scale: .45,
		rotation: function (i) { return [-9, 7, -6][i % 3]; },
		opacity: 0,
		duration: 1.3,
		stagger: .12,
		ease: "back.out(1.4)",
		clearProps: "transform,opacity",
		invalidateOnRefresh: true,
		scrollTrigger: { trigger: media, start: "top 80%", toggleActions: "play none none none" }
	});
}


/*
	package-2 cta — the three photos of the fan: the middle one pops in, then the two sides open out from behind it into their 13deg tilt
*/
function ttPackage2Fan() {

	var fan = document.querySelector(".tt-package-2-fan");
	if (!fan || prefersReducedMotion()) return;

	var main = fan.querySelector(".is-main");
	var left = fan.querySelector(".is-left");
	var right = fan.querySelector(".is-right");

	// the tilt (rotate -13 / 13) comes from the css and is put back by clearProps; the sides start flat, behind the middle one (31px from it)
	var open = { rotation: 0, scale: .8, opacity: 0, duration: 1, ease: "back.out(1.6)", clearProps: "transform,opacity" };

	gsap.timeline({ scrollTrigger: { trigger: fan, start: "top 90%", toggleActions: "play none none none" } })
		.from(main, { scale: .6, y: 12, opacity: 0, duration: .7, ease: "back.out(1.6)", clearProps: "transform,opacity" }, 0)
		.from(left, Object.assign({ x: 31 }, open), .3)
		.from(right, Object.assign({ x: -30 }, open), .3);
}


/*
	about-2 — the 2nd and 4th stat cards start level with the others and drop to their place (the css margin) when the row comes into view
*/
function ttAbout2Stats() {

	var stats = document.querySelector(".tt-about-2-stats");
	var cards = stats ? stats.querySelectorAll(".tt-about-2-stat:nth-child(even)") : [];
	if (!cards.length || prefersReducedMotion()) return;

	gsap.from(cards, {
		// back up by their own margin (40px, 0 where the css has no stagger)
		y: function (i, el) { return -parseFloat(getComputedStyle(el).marginTop) || 0; },
		duration: 1.1,
		delay: .35,
		stagger: .15,
		ease: "power3.out",
		clearProps: "transform",
		invalidateOnRefresh: true,
		scrollTrigger: { trigger: stats, start: "top 80%", toggleActions: "play none none none" }
	});
}


/*
	offer-2 — when the card comes into view: the orange shapes slide in from the sides, the suitcase rises, the photos drop onto it one by one, the clouds drift in,
	the traveler slides in from the right, the 30% sticker pops, and the text and the button follow (the title is wa_title_fly)
*/
function ttOffer2Intro() {

	var area = document.querySelector(".tt-offer-2-area");
	var box = area && area.querySelector(".tt-offer-2-box");
	if (!box || prefersReducedMotion()) return;

	var q = function (selector) {
		return box.querySelectorAll(selector);
	};

	// the photos turn about their corner by the css (rotate): only position and size are tweened, and the transform is put back by clearProps
	var clear = "transform,opacity";

	gsap.timeline({ defaults: { ease: "power3.out", clearProps: clear }, scrollTrigger: { trigger: box, start: "top 78%", toggleActions: "play none none none" } })
		.from(box, { y: 60, opacity: 0, duration: .9 }, 0)
		.from(q(".tt-offer-2-blob.is-left"), { x: -90, opacity: 0, duration: 1.2 }, .1)
		.from(q(".tt-offer-2-blob.is-right"), { x: 90, opacity: 0, duration: 1.2 }, .1)
		.from(q(".tt-offer-2-dash, .tt-offer-2-ellipse, .tt-offer-2-icon"), { opacity: 0, scale: .6, duration: .9, stagger: .1 }, .35)
		.from(q(".tt-offer-2-bag"), { y: 130, opacity: 0, duration: 1.1, ease: "back.out(1.3)" }, .3)
		.from(q(".tt-offer-2-pic"), { y: -70, scale: .5, opacity: 0, duration: 1, stagger: .14, ease: "back.out(1.6)" }, .6)
		.from(q(".tt-offer-2-cloud"), { x: -60, y: 30, opacity: 0, duration: 1.3, stagger: .12 }, .8)
		.from(q(".tt-offer-2-man"), { x: 130, opacity: 0, duration: 1.3 }, .5)
		.from(q(".tt-offer-2-sticker"), { scale: .2, rotation: -25, opacity: 0, duration: .9, ease: "back.out(2)" }, 1.3)
		.from(q(".tt-offer-2-content .tt-subtitle-1"), { clipPath: "inset(0 100% 0 0)", x: -12, duration: .9, ease: "power2.out", clearProps: "clipPath,transform" }, .5)
		.from(q(".tt-offer-2-text"), { y: 26, opacity: 0, duration: .9 }, 1)
		.from(q(".tt-offer-2-btn"), { y: 26, opacity: 0, duration: .9 }, 1.15);
}


/*
	destination-2 — the cards slide and loop, autoplay and drag; each card is scaled, moved and leant by its distance (p) from the middle, so at rest
	the five look as in the design (380 / 268 / 200 wide, the sides leant 18deg), and in between they flow into each other
*/
function ttDesti2Slider() {

	if (!document.querySelector(".tt-desti-2-slider .swiper-wrapper")) return;

	// the design, in the middle card widths (380): scale at 1 and 2 places away, centre of the card at 1 and 2 places away
	var S1 = .7385, S2 = .5518, X1 = .9079, X2 = 1.5789, LEAN = 18;

	function lerp(a, b, t) {
		return a + (b - a) * t;
	}

	function scaleAt(a) {
		return a <= 1 ? lerp(1, S1, a) : a <= 2 ? lerp(S1, S2, a - 1) : Math.max(S2 - (a - 2) * .2, .3);
	}

	function centreAt(a) {
		return a <= 1 ? X1 * a : a <= 2 ? lerp(X1, X2, a - 1) : X2 + (X2 - X1) * (a - 2);
	}

	function layout(swiper) {

		// phones show the middle card and a peek of the next ones
		var limit = window.innerWidth < 768 ? 1.6 : 2.6;

		swiper.slides.forEach(function (slide) {
			var p = -slide.progress;
			var a = Math.abs(p);
			var w = slide.offsetWidth;
			var dir = p < 0 ? -1 : 1;
			var lean = LEAN * Math.min(a, 1);
			var s = scaleAt(a);

			// the near side of a leant card is bigger, which moves its middle outwards: 12px of 380 at 18deg, taken back
			var shift = .0318 * s * (lean / LEAN);
			var x = dir * w * (centreAt(a) - a - shift);

			slide.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0) scale(" + s.toFixed(4) + ") perspective(" + (w * 2.316).toFixed(1) + "px) rotateY(" + (-dir * lean).toFixed(2) + "deg)";
			slide.style.opacity = Math.max(0, Math.min((limit - a) / .6, 1)).toFixed(3);
			slide.style.zIndex = Math.round(100 - a * 10);
			slide.style.setProperty("--near", Math.max(0, 1 - a * 2).toFixed(3));
		});
	}

	new Swiper(".tt-desti-2-slider", {
		loop: true,
		initialSlide: 2,
		centeredSlides: true,
		slidesPerView: "auto",
		speed: 700,
		grabCursor: true,
		// keeps going after a drag, stops while the pointer is on it
		autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
		watchSlidesProgress: true,
		on: {
			init: layout,
			setTranslate: layout,
			resize: layout,
			// the cards move with the same time as the wrapper
			setTransition: function (swiper, duration) {
				swiper.slides.forEach(function (slide) {
					slide.style.transitionDuration = duration + "ms";
				});
			}
		}
	});
}


/*
	destination-1 — the two lines beside the button slide in whole (dots too) from the page edges when they come into view
*/
function ttDesti1Lines() {

	var foot = document.querySelector(".tt-desti-1-foot");
	if (!foot || prefersReducedMotion()) return;

	var left = foot.querySelector(".tt-desti-1-line.is-left");
	var right = foot.querySelector(".tt-desti-1-line.is-right");
	if (!left || !right) return;

	// one vars object per tween, GSAP keeps state in it
	var land = function () { return { x: 0, duration: 1.3, ease: "power3.out", clearProps: "x" }; };

	gsap.timeline({ scrollTrigger: { trigger: foot, start: "top 92%", toggleActions: "play none none none" } })
		.fromTo(left, { x: "-100%" }, land(), 0)
		.fromTo(right, { x: "100%" }, land(), 0);
}


/*
	about-1 — the traveler slides from left to right with the scroll and is in her place when the section is centered (from 1200px up, where she stands beside the cards)
*/
function ttAbout1Drift() {

	var area = document.querySelector(".tt-about-1-area");
	var traveler = area && area.querySelector(".tt-about-1-traveler");
	if (!traveler || prefersReducedMotion()) return;

	// the cards start where she ends, so she stops at 0 and never goes behind them
	gsap.matchMedia().add("(min-width: 1200px)", function () {
		gsap.fromTo(traveler, { xPercent: -100 }, {
			xPercent: 0,
			ease: "none",
			scrollTrigger: { trigger: area, start: "top 70%", end: "center center", scrub: 0.6 }
		});
	});
}


/*
	about-1 — the two small photos start on top of each other, midway between their places, and spread out when they come into view (from 1400px, where they are shown)
*/
function ttAbout1Photos() {

	var area = document.querySelector(".tt-about-1-area");
	var p1 = area && area.querySelector(".tt-about-1-photo.is-1");
	var p2 = area && area.querySelector(".tt-about-1-photo.is-2");
	if (!p1 || !p2 || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1400px)", function () {
		// half the way between the two centres; their places come from the css (translate -50%) and are put back by clearProps
		var a = p1.getBoundingClientRect();
		var b = p2.getBoundingClientRect();
		var dx = (b.left + b.width / 2 - a.left - a.width / 2) / 2;
		var dy = (b.top + b.height / 2 - a.top - a.height / 2) / 2;
		var spread = { duration: 1.2, ease: "back.out(1.5)", clearProps: "transform" };

		gsap.timeline({ scrollTrigger: { trigger: p1, start: "top 85%", toggleActions: "play none none none" } })
			.from([p1, p2], { opacity: 0, duration: 0.4, ease: "power2.out", clearProps: "opacity" }, 0)
			.from(p1, Object.assign({ x: "+=" + dx, y: "+=" + dy, rotation: 0 }, spread), 0.3)
			.from(p2, Object.assign({ x: "-=" + dx, y: "-=" + dy }, spread), 0.3);
	});
}


/*
	about-1 — the dotted route with the plane floats a little, all the time (from 1200px, where it is shown; runs only in view)
*/
function ttAbout1Float() {

	var path = document.querySelector(".tt-about-1-path");
	if (!path || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {
		// three different lengths, so it never repeats the same figure
		var tweens = [
			gsap.to(path, { y: -14, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(path, { x: 10, duration: 4.3, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(path, { rotation: 2.5, duration: 3.7, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true })
		];

		ScrollTrigger.create({
			trigger: path,
			start: "top bottom",
			end: "bottom top",
			onToggle: function (self) {
				tweens.forEach(function (t) { self.isActive ? t.play() : t.pause(); });
			}
		});
	});
}


/*
	about-1 — the avatars: each 2.4s the first face leaves and comes back at the end of the row, the others slide one step left
*/
function ttAbout1Avatars() {

	var faces = gsap.utils.toArray(".tt-about-1-avatar");
	if (faces.length < 2 || prefersReducedMotion()) return;

	var n = faces.length;
	var hold = 2.4;
	var step = faces[1].offsetLeft - faces[0].offsetLeft;
	// the place of face i after k steps, as the x it needs from where it sits in the row
	var pos = function (i, k) { return (((i - k) % n) + n) % n; };

	var tl = gsap.timeline({ repeat: -1, paused: true });
	for (var s = 0; s < n; s++) {
		var t = s * hold;
		faces.forEach(function (el, i) {
			var x = (pos(i, s + 1) - i) * step;
			if (i === s) {
				tl.to(el, { scale: 0.3, opacity: 0, duration: 0.35, ease: "power2.in" }, t)
					.set(el, { x: x, zIndex: n }, t + 0.35)
					.to(el, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, t + 0.35);
			} else {
				tl.set(el, { zIndex: pos(i, s + 1) + 1 }, t)
					.to(el, { x: x, duration: 0.7, ease: "power3.inOut" }, t);
			}
		});
	}
	// pads the loop to whole steps
	tl.set({}, {}, n * hold);

	ScrollTrigger.create({
		trigger: ".tt-about-1-avatars",
		start: "top bottom",
		end: "bottom top",
		onToggle: function (self) { self.isActive ? tl.play() : tl.pause(); }
	});
}


/*
	tour-1 — the camera line and the mountain float a little, all the time (the camera from 1200px, the mountain from 992px, where they are shown; runs only in view)
*/
function ttTour1Float() {

	if (prefersReducedMotion()) return;

	[
		{ el: document.querySelector(".tt-tour-1-shape.is-camera"), min: 1200, y: 14, x: 12, rotation: 3, time: [3.4, 4.6, 4.1] },
		{ el: document.querySelector(".tt-tour-1-shape.is-mountain"), min: 992, y: -14, x: -10, rotation: -2, time: [3.8, 5, 4.4] }
	].forEach(function (s) {
		if (!s.el) return;

		gsap.matchMedia().add("(min-width: " + s.min + "px)", function () {
			// three different lengths, so it never repeats the same figure
			var tweens = [
				gsap.to(s.el, { y: s.y, duration: s.time[0], ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
				gsap.to(s.el, { x: s.x, duration: s.time[1], ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
				gsap.to(s.el, { rotation: s.rotation, duration: s.time[2], ease: "sine.inOut", repeat: -1, yoyo: true, paused: true })
			];

			ScrollTrigger.create({
				trigger: s.el,
				start: "top bottom",
				end: "bottom top",
				onToggle: function (self) {
					tweens.forEach(function (t) { self.isActive ? t.play() : t.pause(); });
				}
			});
		});
	});
}


/*
	choose-1 — with the scroll the suitcase slides in from the left and the couple photo zooms out, both in place when the picture is centered
*/
function ttChoose1Scroll() {

	var media = document.querySelector(".tt-choose-1-media");
	var product = media && media.querySelector(".tt-choose-1-product");
	var photo = media && media.querySelector(".tt-choose-1-photo img");
	if (!product || !photo || prefersReducedMotion()) return;

	var scroll = { trigger: media, start: "top 85%", end: "center center", scrub: 0.6 };

	gsap.fromTo(product, { xPercent: -45, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "none", scrollTrigger: scroll });
	// the photo is clipped by its box (wa-fix), so the zoom stays inside it
	gsap.fromTo(photo, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: scroll });
}


/*
	choose-1 — the route with the map and the suitcase drifts for ever; it runs only while it is on the screen (it is hidden under 1200)
*/
function ttChoose1Float() {

	var shape = document.querySelector(".tt-choose-1-shape");
	if (!shape || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {
		// three different lengths, so it never repeats the same figure
		var tweens = [
			gsap.to(shape, { y: -16, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(shape, { x: 12, duration: 4.4, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(shape, { rotation: 2, duration: 3.8, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true })
		];

		ScrollTrigger.create({
			trigger: shape,
			start: "top bottom",
			end: "bottom top",
			onToggle: function (self) {
				tweens.forEach(function (t) { self.isActive ? t.play() : t.pause(); });
			}
		});
	});
}


/*
	category-1 — the cards slide with the active one in the middle (the shadow), edge to edge of the page; the arrows loop it
*/
function ttCat1Slider() {

	var wrapper = document.querySelector(".tt-cat-1-slider .swiper-wrapper");
	if (!wrapper) return;

	// six cards are too few for a loop on a wide page (Swiper wants the cards in view and one more): the row is doubled, the copies are hidden from the screen readers and the tab key
	Array.prototype.slice.call(wrapper.children).forEach(function (slide) {
		var copy = slide.cloneNode(true);
		copy.setAttribute("aria-hidden", "true");
		copy.querySelectorAll("a").forEach(function (a) { a.setAttribute("tabindex", "-1"); });
		wrapper.appendChild(copy);
	});

	new Swiper(".tt-cat-1-slider", {
		loop: true,
		speed: 700,
		spaceBetween: 16,
		slidesPerView: "auto",
		centeredSlides: true,
		grabCursor: true,
		// keeps going after a drag or an arrow, stops while the pointer is on it
		autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
		navigation: {
			prevEl: ".tt-cat-1-prev",
			nextEl: ".tt-cat-1-next"
		},
		breakpoints: {
			768: { spaceBetween: 28 }
		}
	});
}


/*
	team-1 — the four cards start in one row; with the scroll the 2nd and 4th go down to their place (the drop is --tt-team-drop in the css)
*/
function ttTeam1Drop() {

	var grid = document.querySelector(".tt-team-1-grid");
	if (!grid) return;

	var lower = gsap.utils.toArray(".tt-team-1-item", grid).filter(function (el, i) { return i % 2 === 1; });
	var drop = function () { return parseFloat(getComputedStyle(grid).getPropertyValue("--tt-team-drop")) || 0; };

	// without motion they stand where the scroll would leave them
	if (prefersReducedMotion()) {
		gsap.set(lower, { y: drop });
		return;
	}

	gsap.fromTo(lower, { y: 0 }, {
		y: drop,
		ease: "none",
		scrollTrigger: { trigger: grid, start: "top 85%", end: "top 25%", scrub: 0.6, invalidateOnRefresh: true }
	});
}


/*
	step-1 — one step is active, with its picture sharp: a click takes it, and from 1200px the section is pinned and the scroll takes the active one down the list
*/
function ttStep1Pin() {

	var area = document.querySelector(".tt-step-1-area");
	if (!area) return;

	var cards = gsap.utils.toArray(".tt-step-1-card", area);
	var pics = gsap.utils.toArray(".tt-step-1-pic", area);
	var count = cards.length;
	var current = 0;

	function activate(index) {
		if (index === current) return;
		current = index;
		cards.forEach(function (card, i) { card.classList.toggle("is-active", i === index); });
		pics.forEach(function (pic, i) { pic.classList.toggle("is-active", i === index); });
	}

	cards.forEach(function (card, i) {
		card.addEventListener("click", function () { activate(i); });
	});

	if (prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {
		ScrollTrigger.create({
			trigger: area,
			// a screen shorter than the section holds it by its foot
			start: function () { return area.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"; },
			// half a screen of scroll for every step
			end: function () { return "+=" + window.innerHeight * count * 0.5; },
			pin: true,
			anticipatePin: 1,
			invalidateOnRefresh: true,
			onUpdate: function (self) { activate(Math.min(count - 1, Math.floor(self.progress * count))); }
		});
	});
}


/*
	step-1 — the plane flies along the dotted route for ever, turning with it (the route is the 727 x 895 box of the markup, from 1200px where it is shown)
*/
function ttStep1Plane() {

	var area = document.querySelector(".tt-step-1-area");
	var path = area && area.querySelector(".tt-step-1-trail-path");
	var plane = area && area.querySelector(".tt-step-1-plane");
	if (!path || !plane || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {

		var length = path.getTotalLength();
		var run = { p: 0 };

		plane.style.transform = "none";
		gsap.set(plane, { xPercent: -50, yPercent: -50 });

		// the path is drawn from the top to the right end, the plane goes the other way: out of the right end, along the foot, up the left side, over the loop, away at the top
		function fly() {
			var s = length * (1 - run.p);
			var at = path.getPointAtLength(s);
			var ahead = path.getPointAtLength(Math.max(s - 2, 0));

			gsap.set(plane, {
				left: (at.x / 727 * 100) + "%",
				top: (at.y / 895 * 100) + "%",
				rotation: Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180 / Math.PI,
				// soft in and out at the ends of the line
				opacity: Math.min(run.p / .03, (1 - run.p) / .03, 1)
			});
		}

		fly();

		var tween = gsap.to(run, { p: 1, duration: 30, ease: "none", repeat: -1, paused: true, onUpdate: fly });

		// it flies only while the section is on the screen (the pinned section stays there, so the screen is watched, not the scroll)
		var watch = new IntersectionObserver(function (entries) {
			tween.paused(!entries[0].isIntersecting);
		});
		watch.observe(area);

		return function () { watch.disconnect(); };
	});
}


/*
	step-1 — the heart and the van float a little, all the time (from 1600px, where they are shown; runs only in view)
*/
function ttStep1Float() {

	var area = document.querySelector(".tt-step-1-area");
	var shape = area && area.querySelector(".tt-step-1-shape");
	if (!shape || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1600px)", function () {
		// three different lengths, so it never repeats the same figure
		var tweens = [
			gsap.to(shape, { y: -14, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(shape, { x: 10, duration: 4.4, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true }),
			gsap.to(shape, { rotation: 3, duration: 3.8, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true })
		];

		// the pinned section stays on the screen, so the screen is watched, not the scroll
		var watch = new IntersectionObserver(function (entries) {
			tweens.forEach(function (t) { t.paused(!entries[0].isIntersecting); });
		});
		watch.observe(area);

		return function () { watch.disconnect(); };
	});
}


/*
	package-1 — the cards fade into each other; the big picture changes with the card (the arrows loop it)
*/
function ttPackage1Slider() {

	var area = document.querySelector(".tt-package-1-area");
	var slider = area && area.querySelector(".tt-package-1-slider");
	if (!slider) return;

	var pics = gsap.utils.toArray(".tt-package-1-pic", area);

	function show(index) {
		pics.forEach(function (pic, i) { pic.classList.toggle("is-active", i === index); });
	}

	new Swiper(slider, {
		loop: true,
		speed: 700,
		effect: "fade",
		fadeEffect: { crossFade: true },
		grabCursor: true,
		// keeps going after a drag or an arrow, stops while the pointer is on it
		autoplay: { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
		navigation: {
			prevEl: ".tt-package-1-prev",
			nextEl: ".tt-package-1-next"
		},
		on: {
			init: function () { show(this.realIndex); },
			slideChange: function () { show(this.realIndex); }
		}
	});
}


/*
	testi-2 — a stack of cards: the front one is dragged (past 3vw it goes to the back), the arrows step, autoplay 5s, paused under the pointer
*/
function ttTesti2Slider() {

	var slider = document.querySelector(".tt-testi-2-slider");
	if (!slider) return;

	var slides = slider.querySelectorAll(".tt-testi-2-slide");
	var total = slides.length;
	var cur = 0;
	var locked = false;
	var hover = false;
	var drag = null;
	var timer = null;

	function clamp(v, min, max) { return Math.min(Math.max(v, min), max); }

	// data-pos: 0 front, 1-3 behind, 4 hidden
	function place() {
		slides.forEach(function (slide, i) {
			var pos = (i - cur + total) % total;
			slide.setAttribute("data-pos", Math.min(pos, 4));
			slide.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
		});
	}

	function play() {
		clearInterval(timer);
		if (prefersReducedMotion()) return;
		timer = setInterval(function () { if (!hover && !drag) fling(1); }, 5000);
	}

	function go(step) {
		if (locked) return;
		locked = true;
		cur = (cur + step + total) % total;
		place();
		play();
		setTimeout(function () { locked = false; }, 600);
	}

	// x, y in vw: the card moves and tilts with them
	function tilt(x, y) {
		var ry = clamp(0.8 * x, -35, 35);
		var rx = clamp(-0.8 * y, -25, 25);
		var rz = clamp(0.2 * x, -15, 15);
		return "translate3d(" + x + "vw, " + y + "vw, 0) rotateX(" + rx + "deg) rotateY(" + ry + "deg) rotateZ(" + rz + "deg) scale(1.02)";
	}

	function release(slide) {
		slide.style.transform = "";
		slide.style.transition = "";
	}

	slider.addEventListener("mouseenter", function () { hover = true; slider.classList.add("is-hover"); });
	slider.addEventListener("mouseleave", function () { hover = false; slider.classList.remove("is-hover"); });

	slider.addEventListener("pointerdown", function (e) {
		var slide = e.target.closest(".tt-testi-2-slide");
		if (locked || !slide || slide.getAttribute("data-pos") !== "0") return;
		drag = { slide: slide, x: e.clientX, y: e.clientY, vx: 0, vy: 0 };
		slide.style.transition = "none";
		slider.classList.add("is-drag");
		try { slide.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is gone */ }
	});

	// the card follows the pointer (in vw, 25 across, 18 up and down) and tilts with it
	slider.addEventListener("pointermove", function (e) {
		if (!drag) return;
		var k = 100 / window.innerWidth;
		drag.vx = clamp((e.clientX - drag.x) * k, -25, 25);
		drag.vy = clamp((e.clientY - drag.y) * k, -18, 18);
		drag.slide.style.transform = tilt(drag.vx, drag.vy);
	});

	// the arrows and autoplay throw the front card out the way a drag does (14vw to the side), then it goes to the back
	function fling(step) {
		if (locked || drag) return;
		var slide = slider.querySelector('.tt-testi-2-slide[data-pos="0"]');
		locked = true;
		slide.style.transition = "transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)";
		slide.style.transform = tilt(step > 0 ? -14 : 14, -3);
		setTimeout(function () {
			release(slide);
			locked = false;
			go(step);
		}, 350);
	}

	function end() {
		if (!drag) return;
		var moved = Math.sqrt(drag.vx * drag.vx + drag.vy * drag.vy) > 3;
		release(drag.slide);
		drag = null;
		slider.classList.remove("is-drag");
		if (moved) go(1);
	}
	slider.addEventListener("dragstart", function (e) { e.preventDefault(); });
	slider.addEventListener("pointerup", end);
	slider.addEventListener("pointercancel", end);

	document.querySelector(".tt-testi-2-prev").addEventListener("click", function () { fling(-1); });
	document.querySelector(".tt-testi-2-next").addEventListener("click", function () { fling(1); });

	place();
	play();
}


/*
	faq-2 — one answer open at a time, a click on the open one closes it
*/
function ttFaq2Accordion() {

	var items = document.querySelectorAll(".tt-faq-2-item");
	if (!items.length) return;

	items.forEach(function (item) {
		var head = item.querySelector(".tt-faq-2-head");
		head.addEventListener("click", function () {
			var open = !item.classList.contains("is-open");
			items.forEach(function (other) {
				var on = other === item && open;
				other.classList.toggle("is-open", on);
				other.querySelector(".tt-faq-2-head").setAttribute("aria-expanded", on ? "true" : "false");
			});
		});
	});
}


/*
	gallery-2 — each tile crossfades to its partner picture one after another (0.5s, 0.3s apart), holds 1s, then back; loops
*/
function ttGallery2Swap() {

	var area = document.querySelector(".tt-gallery-2-area");
	if (!area || typeof gsap === "undefined") return;

	var alts = area.querySelectorAll(".tt-gallery-2-pic.is-alt");
	if (!alts.length) return;

	var tl = gsap.timeline({ repeat: -1, paused: true });
	tl.to(alts, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.3 }, 1);
	tl.to(alts, { opacity: 0, duration: 0.5, ease: "none", stagger: 0.3 }, ">+=1");

	// runs only while the section is on screen
	if (typeof ScrollTrigger !== "undefined") {
		ScrollTrigger.create({
			trigger: area,
			start: "top bottom",
			end: "bottom top",
			onToggle: function (self) { self.isActive ? tl.play() : tl.pause(); }
		});
	} else {
		tl.play();
	}
}


/*
	package-2 — the tabs show the cards of one category (data-cat holds one or more)
*/
function ttPackage2Filter() {

	var area = document.querySelector(".tt-package-2-area");
	if (!area) return;

	var tabs = area.querySelectorAll(".tt-package-2-tab");
	var cols = area.querySelectorAll(".tt-package-2-col");

	tabs.forEach(function (tab) {
		tab.addEventListener("click", function () {
			var key = tab.getAttribute("data-filter");

			tabs.forEach(function (t) {
				var on = t === tab;
				t.classList.toggle("is-active", on);
				t.setAttribute("aria-pressed", on ? "true" : "false");
			});

			cols.forEach(function (col) {
				var show = key === "all" || col.getAttribute("data-cat").split(" ").indexOf(key) > -1;
				col.classList.toggle("is-hide", !show);
				// restarts the fade-in of the shown ones
				if (show) {
					col.classList.remove("is-in");
					void col.offsetWidth;
					col.classList.add("is-in");
				}
			});
		});
	});
}


/*
	about-2 — the stat numbers count up once when they come into view
*/
function ttAbout2Counters() {

	var nums = document.querySelectorAll(".tt-about-2-stats [data-count]");
	if (!nums.length || prefersReducedMotion()) return;

	nums.forEach(function (el) {
		var to = parseInt(el.getAttribute("data-count"), 10);
		var state = { n: 0 };
		el.textContent = "0";

		ScrollTrigger.create({
			trigger: el,
			start: "top 90%",
			toggleActions: "play none none none",
			onEnter: function () {
				gsap.to(state, {
					n: to,
					duration: 2,
					ease: "power2.out",
					onUpdate: function () { el.textContent = Math.round(state.n); }
				});
			}
		});
	});
}


/*
	exp-2 — the middle picture changes every 4s; a tour under the pointer shows its own picture
*/
function ttExp2Photos() {

	var area = document.querySelector(".tt-exp-2-area");
	var pics = area ? area.querySelectorAll(".tt-exp-2-pic") : [];
	if (!pics.length) return;

	var now = 0;
	var timer = null;

	function show(i) {
		now = (i + pics.length) % pics.length;
		pics.forEach(function (pic, n) { pic.classList.toggle("is-active", n === now); });
	}

	function play() {
		if (prefersReducedMotion()) return;
		clearInterval(timer);
		timer = setInterval(function () { show(now + 1); }, 4000);
	}

	area.querySelectorAll(".tt-exp-2-item").forEach(function (item) {
		var i = parseInt(item.getAttribute("data-img"), 10) - 1;
		["mouseenter", "focus"].forEach(function (ev) {
			item.addEventListener(ev, function () { clearInterval(timer); show(i); });
		});
		["mouseleave", "blur"].forEach(function (ev) {
			item.addEventListener(ev, play);
		});
	});

	play();
}


/*
	cta-1 — on scroll: the video settles from a zoom, the title lines rise, the plane picture lands, then the text and the form come in
*/
function ttCta1Intro() {

	var area = document.querySelector(".tt-cta-1-area");
	if (!area || prefersReducedMotion()) return;

	var video = area.querySelector(".tt-cta-1-video video");
	var lines = area.querySelectorAll(".tt-cta-1-line");
	var pill = area.querySelector(".tt-cta-1-pill");
	var text = area.querySelector(".tt-cta-1-text");
	var field = area.querySelector(".tt-cta-1-field");
	var btn = area.querySelector(".tt-cta-1-btn");
	var btnIcon = area.querySelector(".tt-cta-1-btn .icon");

	// the field and the button have a css transition (hover): off while they come in, or GSAP reads a half-way value
	var moved = [field, btn, btnIcon];
	gsap.set(moved, { transition: "none" });

	var tl = gsap.timeline({
		defaults: { ease: "power3.out" },
		scrollTrigger: { trigger: area, start: "top 65%", toggleActions: "play none none none" },
		onComplete: function () {
			gsap.set(moved, { clearProps: "transition" });
		}
	});

	tl.from(video, { scale: 1.15, duration: 2.6, ease: "power2.out", clearProps: "transform" }, 0)
		.from(lines, { y: 48, opacity: 0, duration: 1, stagger: .15, clearProps: "transform,opacity" }, .1)
		.from(pill, { scale: 0, rotation: -25, duration: 1, ease: "back.out(1.6)", clearProps: "transform" }, .35)
		.from(text, { y: 24, opacity: 0, duration: .9, clearProps: "transform,opacity" }, .6)
		.from(field, { x: -40, opacity: 0, duration: .9, clearProps: "transform,opacity" }, .8)
		.from(btn, { x: 40, opacity: 0, duration: .9, clearProps: "transform,opacity" }, .9)
		.from(btnIcon, { x: -14, opacity: 0, duration: .7, clearProps: "transform,opacity" }, 1.4);
}


/*
	foot-3 — on scroll: the three photos are dealt onto the pile one by one, each turning into its tilt
*/
function ttFoot3Intro() {

	var collage = document.querySelector(".tt-foot-3-collage");
	if (!collage || prefersReducedMotion()) return;

	var pics = collage.querySelectorAll(".tt-foot-3-pic");
	// where each photo comes from: [x, y, extra turn]
	var from = [[-70, -90, -24], [-90, 70, 16], [80, 90, 26]];

	pics.forEach(function (pic, i) {
		gsap.from(pic, {
			x: from[i][0], y: from[i][1], rotation: "+=" + from[i][2],
			scale: 0.6, opacity: 0, duration: 1.1, ease: "back.out(1.4)", delay: i * 0.22,
			clearProps: "transform,opacity",
			scrollTrigger: { trigger: collage, start: "top 88%", toggleActions: "play none none none" }
		});
	});
}



/*
	foot-1 — on scroll: a plane flies over the big word, a dotted route grows behind it and the word shows in its wake
*/
function ttFoot1Intro() {

	var wrap = document.querySelector(".tt-foot-1-word-wrap");
	if (!wrap || prefersReducedMotion()) return;

	var word = wrap.querySelector(".tt-foot-1-word");
	var plane = wrap.querySelector(".tt-foot-1-plane");
	var trail = wrap.querySelector(".tt-foot-1-trail");

	// the word, the plane and the route share one duration and one ease, so the edge of the word is always at the plane
	var fly = { duration: 2.2, ease: "power2.inOut" };

	gsap.set(word, { clipPath: "inset(-5% 100% -5% 0)" });
	gsap.set(plane, { xPercent: -50 });

	gsap.timeline({
		scrollTrigger: { trigger: wrap, start: "top 92%", toggleActions: "play none none none" },
		onComplete: function () {
			gsap.set(word, { clearProps: "clipPath" });
		}
	})
		.set([plane, trail], { opacity: 1 })
		.fromTo(plane, { x: 0 }, Object.assign({ x: function () { return wrap.offsetWidth; } }, fly), 0)
		.fromTo(trail, { scaleX: 0 }, Object.assign({ scaleX: 1 }, fly), 0)
		.to(word, Object.assign({ clipPath: "inset(-5% 0% -5% 0)" }, fly), 0)
		// the plane flies on and out, the route fades
		.to(plane, { x: function () { return wrap.offsetWidth + 160; }, opacity: 0, duration: .7, ease: "power1.in" }, 2.2)
		.to(trail, { opacity: 0, duration: .9, ease: "power1.out" }, 2.3);
}


/*
	foot-2 — the photo is scrubbed by the scroll (parallax rise + zoom-out + light), the big word flips up letter by letter out of a blur
*/
function ttFoot2Intro() {

	var area = document.querySelector(".tt-foot-2-area");
	var bg = area && area.querySelector(".tt-foot-2-bg");
	var word = area && area.querySelector(".tt-foot-2-word");
	if (!bg || !word || prefersReducedMotion()) return;

	// the photo ends at rest on the last pixel of the page (= the design); the start is counted from its own top edge (29% down the footer)
	gsap.fromTo(bg,
		{ yPercent: 9, scale: 1.25, transformOrigin: "50% 100%", filter: "brightness(.35) saturate(.7)" },
		{
			yPercent: 0,
			scale: 1,
			filter: "brightness(1) saturate(1)",
			ease: "none",
			scrollTrigger: {
				trigger: area,
				start: function () { return "top+=" + bg.offsetTop + " bottom"; },
				end: "bottom bottom",
				scrub: 1.2,
				invalidateOnRefresh: true
			}
		}
	);

	// the word is on screen only for the last 130px of the page, so it is timed, not scrubbed; both copies are split alike and move together
	var sharp = word.querySelector(".sharp");
	var blur = word.querySelector(".blur");
	var split = [new SplitText(sharp, { type: "chars" }), new SplitText(blur, { type: "chars" })];
	var chars = split[0].chars.concat(split[1].chars);

	gsap.set(chars, { opacity: 0, y: "0.4em", rotationX: -90, transformPerspective: 700, transformOrigin: "50% 100%" });

	var tl = gsap.timeline({
		scrollTrigger: { trigger: word, start: "top 98%", toggleActions: "play none none none" },
		onComplete: function () {
			split.forEach(function (s) { s.revert(); });
			// revert leaves style="null" behind
			sharp.removeAttribute("style");
			blur.removeAttribute("style");
		}
	});

	// the same letter of both copies starts together
	split[0].chars.forEach(function (ch, i) {
		tl.to([ch, split[1].chars[i]], { opacity: 1, y: 0, rotationX: 0, duration: 1.3, ease: "power3.out" }, i * .07);
	});

	// the soft copy starts out of focus and settles to the blur of the css
	tl.fromTo(blur, { filter: "blur(60px)" }, { filter: "blur(14px)", duration: 1.8, ease: "power2.out", clearProps: "filter" }, 0);
}


/*
	testimonial-1 — a marquee: the row is doubled (the copies are hidden from the screen readers) and runs left at 60px a second, the pointer stops it (css)
*/
function ttTesti1Marquee() {

	var track = document.querySelector(".tt-testi-1-track");
	if (!track) return;

	Array.prototype.slice.call(track.children).forEach(function (slide) {
		var copy = slide.cloneNode(true);
		copy.setAttribute("aria-hidden", "true");
		track.appendChild(copy);
	});

	// half of the track is one full row; images are measured after they are loaded
	var speed = function () {
		track.style.setProperty("--tt-testi-time", (track.scrollWidth / 2 / 60).toFixed(1) + "s");
	};
	speed();
	window.addEventListener("load", speed);
}


/*
	hero-1 — after the preloader: building and card slide up, the title opens, text, button, social bar and stats come in
*/
function agHero1Intro() {

	var area = document.querySelector(".ax-hero-1-area");
	if (!area || prefersReducedMotion()) return;

	var building = area.querySelector(".ax-hero-1-building");
	var card = area.querySelector(".ax-hero-1-card");
	var text = area.querySelector(".ax-hero-1-text");
	var btn = area.querySelector(".btn-elm");
	var social = area.querySelector(".ax-hero-1-social");
	var stats = area.querySelectorAll(".ax-hero-1-rating, .ax-hero-1-stat");

	// from-tweens park the parts behind the preloader, afterPreloader plays the timeline
	var tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

	// they only slide (the hero edge cuts them)
	tl.from(building, { yPercent: 100, duration: 1.5, clearProps: "transform" }, 0)
		.from(card, { yPercent: 160, duration: 1.4, clearProps: "transform" }, .5)
		// the title (wa_blinds_text) opens between the card and the text
		.from(text, { y: 28, opacity: 0, duration: .9, clearProps: "transform,opacity" }, 1.5)
		.from(btn, { y: 28, opacity: 0, duration: .9, clearProps: "transform,opacity" }, 1.75)
		.from(social, { xPercent: -100, duration: 1, clearProps: "transform" }, 2)
		.from(stats, { yPercent: 100, duration: 1, stagger: .12, clearProps: "transform" }, 2.3);

	agHero1First = {
		play: function () {
			tl.play();
		}
	};
}


/*
	hero-2 — after the preloader: the card drops in, then the text, the buttons and the slider follow the title (wa_blinds_text); the slider plays once it is in
*/
function agHero2Intro() {

	var area = document.querySelector(".ax-hero-2-area");
	if (!area || prefersReducedMotion()) return;

	var card = area.querySelector(".ax-hero-2-card");
	var text = area.querySelector(".ax-hero-2-text");
	var btns = area.querySelectorAll(".ax-pr-btn-2, .ax-sd-btn-2");
	var slider = area.querySelector(".ax-hero-2-slider");

	// from-tweens park the parts behind the preloader, afterPreloader plays the timeline
	var tl = gsap.timeline({
		paused: true,
		defaults: { ease: "power3.out" },
		onComplete: function () {
			if (agHero2Swiper) agHero2Swiper.autoplay.start();
		}
	});

	// the title opens from 0.9s
	tl.from(card, { y: -40, opacity: 0, duration: 1, clearProps: "transform,opacity" }, .3)
		.from(text, { y: 28, opacity: 0, duration: .9, clearProps: "transform,opacity" }, 1.5)
		.from(btns, { y: 28, opacity: 0, duration: .9, stagger: .12, clearProps: "transform,opacity" }, 1.75)
		.from(slider, { x: 160, opacity: 0, duration: 1.2, clearProps: "transform,opacity" }, 2);

	agHero2First = {
		play: function () {
			tl.play();
		}
	};
}


/*
	hero-3 — after the preloader: the plate of the form and the form on it slide in over the photo from the left edge of the card (the card clips them),
	then the last line of the title is typed once the title (wa_blinds_text) is open, the cursor follows the text
*/
function agHero3Intro() {

	var area = document.querySelector(".ax-hero-3-area");
	if (!area || prefersReducedMotion()) return;

	var parts = area.querySelectorAll(".ax-hero-3-panel, .ax-hero-3-form-wrap");

	// the from-tween parks them behind the preloader, afterPreloader plays it
	var tl = gsap.timeline({ paused: true });
	// 520px: the plate (456px wide) starts wholly outside the card
	tl.from(parts, { x: -520, duration: 1.3, ease: "power3.out", clearProps: "transform" }, .3);

	// the title opens at 0.9s and takes 1.1s, the typing starts while its last slats are still opening
	var type = area.querySelector(".ax-hero-3-type-text");
	if (type) {
		var full = type.textContent.trim();
		var typed = { n: 0 };
		type.textContent = "";
		tl.to(typed, {
			n: full.length,
			duration: full.length * .09,
			ease: "none",
			onUpdate: function () {
				type.textContent = full.slice(0, Math.round(typed.n));
			},
			onComplete: function () {
				type.textContent = full;
			}
		}, 1.5);
	}

	agHero3First = {
		play: function () {
			tl.play();
		}
	};
}


/*
	hero-3 — parallax: the photo drops slower than the page while the hero scrolls away (it is 50% taller than the hero, 16.5% of its own height is the 25% it has)
*/
function agHero3Parallax() {

	var area = document.querySelector(".ax-hero-3-area");
	var bg = area && area.querySelector(".ax-hero-3-bg");
	if (!bg || prefersReducedMotion()) return;

	gsap.to(bg, {
		yPercent: 16.5,
		ease: "none",
		scrollTrigger: { trigger: area, start: "top top", end: "bottom top", scrub: true }
	});
}


/*
	service-3 — from 992px up the section is pinned (is-pinned) and the cards go up with the scroll, the list follows the card in the middle,
	a click on a list item scrolls to its card
*/
function agService3Scroll() {

	var area = document.querySelector(".ax-service-3-area");
	if (!area || prefersReducedMotion()) return;

	var track = area.querySelector(".ax-service-3-track");
	var list = area.querySelector(".ax-service-3-list");
	var cards = gsap.utils.toArray(".ax-service-3-card", area);
	var items = gsap.utils.toArray(".ax-service-3-item", area);
	if (!track || !list || cards.length < 2) return;

	gsap.matchMedia().add("(min-width: 992px)", function () {

		area.classList.add("is-pinned");

		// the middle of every card inside the track
		var centers = [];
		var measure = function () {
			centers = cards.map(function (card) {
				return card.offsetTop + card.offsetHeight / 2;
			});
		};
		measure();

		var active = -1;
		var setActive = function (i) {
			if (i === active) return;
			active = i;
			items.forEach(function (item, n) {
				item.classList.toggle("is-active", n === i);
			});
			list.style.setProperty("--ax-i", i);
		};

		// the first card stands in the middle of the section, the last one ends there; 1px of scroll is 1px of the cards
		var tween = gsap.fromTo(track, {
			y: function () {
				measure();
				return area.offsetHeight / 2 - centers[0];
			}
		}, {
			y: function () {
				return area.offsetHeight / 2 - centers[centers.length - 1];
			},
			ease: "none",
			scrollTrigger: {
				trigger: area,
				start: "top top",
				end: function () {
					measure();
					return "+=" + (centers[centers.length - 1] - centers[0]);
				},
				pin: true,
				scrub: 0.6,
				anticipatePin: 1,
				invalidateOnRefresh: true,
				refreshPriority: 1,
				onUpdate: function (self) {
					var run = self.progress * (centers[centers.length - 1] - centers[0]);
					var near = 0;
					centers.forEach(function (c, n) {
						if (Math.abs(c - centers[0] - run) < Math.abs(centers[near] - centers[0] - run)) near = n;
					});
					setActive(near);
				}
			}
		});

		var clicks = items.map(function (item, n) {
			var go = function () {
				window.scrollTo({ top: tween.scrollTrigger.start + centers[n] - centers[0], behavior: "smooth" });
			};
			item.addEventListener("click", go);
			return go;
		});

		return function () {
			items.forEach(function (item, n) {
				item.removeEventListener("click", clicks[n]);
			});
			area.classList.remove("is-pinned");
			area.removeAttribute("style");
			list.style.removeProperty("--ax-i");
		};
	});
}


/*
	hero-2 — the feature cards slider, looping, autoplay every 4s; the counter and its line follow the active card
*/
function agHero2Slider() {

	var box = document.querySelector(".ax-hero-2-slider");
	if (!box) return;

	var now = box.querySelector(".ax-hero-2-counter-now");
	var total = box.querySelector(".ax-hero-2-counter-total");
	var bar = box.querySelector(".ax-hero-2-counter-bar");
	// counted before the loop adds its copies
	var count = box.querySelectorAll(".ax-hero-2-swiper .swiper-slide").length;

	function update(swiper) {
		var n = swiper.realIndex + 1;
		now.textContent = (n < 10 ? "0" : "") + n;
		total.textContent = (count < 10 ? "0" : "") + count;
		bar.style.width = (n / count * 100) + "%";
	}

	agHero2Swiper = new Swiper(".ax-hero-2-swiper", {
		slidesPerView: "auto",
		spaceBetween: 16,
		speed: 900,
		loop: true,
		grabCursor: true,
		autoplay: prefersReducedMotion() ? false : { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
		on: {
			init: update,
			slideChange: update
		}
	});

	// it starts when the intro is done
	if (agHero2Swiper.autoplay.running) agHero2Swiper.autoplay.stop();
}


/*
	service-2 — the services accordion: the card under the mouse (or touched) opens, its picture opens on the left
*/
function agService2Accordion() {

	var area = document.querySelector(".ax-service-2-area");
	if (!area) return;

	var cards = area.querySelectorAll(".ax-service-2-card");
	var imgs = area.querySelectorAll(".ax-service-2-img");

	function open(i) {
		cards.forEach(function (card, n) {
			card.classList.toggle("is-active", n === i);
		});
		imgs.forEach(function (img, n) {
			img.classList.toggle("is-active", n === i);
		});
	}

	cards.forEach(function (card, i) {
		card.addEventListener("mouseenter", function () { open(i); });
		card.addEventListener("focusin", function () { open(i); });
		card.addEventListener("click", function () { open(i); });
	});
}


/*
	about-2 — the mission / vision / goal buttons. From 1200px up the section stays on the screen while the page is scrolled and the buttons
	change one after the other (half a screen of scroll for each), then the page goes on; below that, and by a click, they change by hand
*/
function agAbout2Tabs() {

	var area = document.querySelector(".ax-about-2-area");
	if (!area) return;

	var grid = area.querySelector(".ax-about-2-grid");
	var tabs = area.querySelectorAll(".ax-about-2-tab");
	var panels = area.querySelectorAll(".ax-about-2-panel");
	var lines = area.querySelectorAll(".ax-about-2-tabs-line");
	var pin = null;

	function open(i) {
		tabs.forEach(function (tab, n) {
			tab.classList.toggle("is-active", n === i);
			tab.setAttribute("aria-selected", n === i ? "true" : "false");
		});
		panels.forEach(function (panel, n) {
			panel.classList.toggle("is-active", n === i);
		});
		// the line after the open button is dark (the last button has none: the one before it)
		lines.forEach(function (line, n) {
			line.classList.toggle("is-on", n === Math.min(i, lines.length - 1));
		});
	}

	// while it is pinned a click scrolls to the place of its button, the scroll then opens it
	tabs.forEach(function (tab, i) {
		tab.addEventListener("click", function () {
			if (pin && pin.isActive) {
				window.scrollTo({ top: pin.start + (pin.end - pin.start) * (i + .5) / tabs.length, behavior: "smooth" });
			} else {
				open(i);
			}
		});
	});

	if (prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {

		pin = ScrollTrigger.create({
			trigger: area,
			// a section taller than the screen is held with its grid in the middle of the screen, 20px higher (the title goes out at the top)
			start: function () {
				if (area.offsetHeight <= window.innerHeight) return "center center";
				var gap = grid.getBoundingClientRect().top - area.getBoundingClientRect().top;
				return "top+=" + gap + " top+=" + Math.max(24, (window.innerHeight - grid.offsetHeight) / 2 - 20);
			},
			end: function () {
				return "+=" + window.innerHeight * tabs.length * .5;
			},
			pin: true,
			anticipatePin: 1,
			invalidateOnRefresh: true,
			// measured first, so what is below counts the space of the pin
			refreshPriority: 1,
			onUpdate: function (self) {
				open(Math.min(tabs.length - 1, Math.floor(self.progress * tabs.length)));
			}
		});

		return function () {
			pin = null;
		};
	});
}


/*
	experience-2 — from 1200px up: the photos fade in one by one (by time) as the section comes into view; held on the screen, the scroll then turns the ring and swaps the number. Below that it stays still
*/
function agExperience2Ring() {

	var area = document.querySelector(".ax-experience-2-area");
	if (!area || prefersReducedMotion()) return;

	var ring = area.querySelector(".ax-experience-2-ring");
	var infos = area.querySelectorAll(".ax-experience-2-info");
	var glow = area.querySelector(".ax-experience-2-glow");
	var steps = infos.length;

	gsap.matchMedia().add("(min-width: 1200px)", function () {

		// the order of the markup runs anti-clockwise; the photos come in clockwise from the top
		var cards = Array.prototype.slice.call(area.querySelectorAll(".ax-experience-2-card")).reverse();
		cards.unshift(cards.pop());

		// by time: plays when the section is 40% in view, goes back when it is scrolled out upwards
		var intro = gsap.timeline({
			defaults: { ease: "power2.out" },
			scrollTrigger: { trigger: area, start: "top 60%", toggleActions: "play none none reverse" }
		});

		// the first number is there from the start
		intro.fromTo(glow, { autoAlpha: 0 }, { autoAlpha: 1, duration: .8 }, 0)
			.fromTo(cards, { autoAlpha: 0 }, { autoAlpha: 1, duration: .6, stagger: .12 }, .1);

		// by scroll: 1 time unit = 60% of a screen, one for every number; 180° is a multiple of 36°, the photos end on the places of the design
		var tl = gsap.timeline({
			defaults: { ease: "none" },
			scrollTrigger: {
				trigger: area,
				start: "top top",
				end: function () {
					return "+=" + window.innerHeight * steps * .6;
				},
				pin: true,
				scrub: 1,
				anticipatePin: 1,
				invalidateOnRefresh: true
			}
		});

		tl.fromTo(ring, { "--spin": 0 }, { "--spin": 180, duration: steps }, 0);

		// the number just changes, at every step
		for (var i = 1; i < steps; i++) {
			tl.set(infos[i - 1], { autoAlpha: 0 }, i)
				.set(infos[i], { autoAlpha: 1 }, i);
		}
	});
}


/*
	wa-glass-reveal — fluted glass bars slide across the photo as it scrolls in, the photo glitches in behind them (once)
*/
function agGlassReveal() {

	var photos = gsap.utils.toArray(".wa-glass-reveal");
	if (!photos.length || prefersReducedMotion()) return;

	// the bars as parts of the pane (which is 90% of the photo): width and how each one bends its slice (minus mirrors it)
	var bars = [[.16, 1.7], [.24, -1.25], [.12, 2.1], [.30, 1.45], [.18, -1.6]];
	var bandCount = 7;

	photos.forEach(function (photo) {

		var img = photo.querySelector("img");
		if (!img) return;

		var make = function (cls, parent) {
			var el = document.createElement("div");
			el.className = cls;
			parent.appendChild(el);
			return el;
		};
		var copyIn = function (parent) {
			var pic = make("wa-glass-pic wa-img-cover", parent);
			var copy = img.cloneNode();
			copy.alt = "";
			copy.removeAttribute("loading");
			pic.appendChild(copy);
			return pic;
		};

		var glass = make("wa-glass", photo);
		glass.setAttribute("aria-hidden", "true");

		var glitch = make("wa-glass-glitch", glass);
		var bands = [];
		for (var i = 0; i < bandCount; i++) {
			var band = make("wa-glass-band", glitch);
			band.style.top = (i * 100 / bandCount) + "%";
			band.style.height = (100 / bandCount + .3) + "%";
			bands.push({ el: band, pic: copyIn(band), off: 0 });
		}

		var cover = make("wa-glass-cover", glass);
		var coverPic = copyIn(cover);

		var ribs = bars.map(function (b) {
			var bar = make("wa-glass-bar", glass);
			return { el: bar, pic: copyIn(bar), w: b[0], s: b[1] };
		});

		var W = 0, H = 0;
		var size = function () {
			W = photo.offsetWidth;
			H = photo.offsetHeight;
			glass.style.setProperty("--w", W + "px");
			glass.style.setProperty("--ph", H + "px");
			bands.forEach(function (b, i) {
				b.pic.style.top = (-i * H / bandCount) + "px";
			});
		};
		size();
		window.addEventListener("resize", size);

		// new random slice offsets every few frames, so the glitch flickers
		var tick = 0;
		var shuffle = function () {
			bands.forEach(function (b) {
				b.off = (Math.random() * 2 - 1) * (Math.random() < .35 ? 70 : 26);
			});
		};
		shuffle();

		var fx = { p: 0 };
		var draw = function () {
			var Wp = W * .9;
			var lead = -Wp + fx.p * (W + Wp * 1.1);
			var x = lead;

			ribs.forEach(function (r) {
				var bw = r.w * Wp;
				var drift = Math.sin(fx.p * 6 + bw) * 10;
				r.el.style.left = x + "px";
				r.el.style.width = (bw + 1) + "px";
				r.pic.style.left = -x + "px";
				r.pic.style.transformOrigin = (x + bw / 2) + "px 50%";
				r.pic.style.transform = "translateX(" + drift + "px) scaleX(" + r.s + ")";
				x += bw;
			});

			// clean photo left of the pane, cover from its leading edge on, glitch just behind it
			var edge = Math.max(0, Math.min(W, lead));
			var cl = Math.max(0, x);
			cover.style.left = cl + "px";
			coverPic.style.left = -cl + "px";
			coverPic.style.transformOrigin = (W / 2) + "px 50%";
			var gl = Math.max(0, edge - W * .32);
			glitch.style.clipPath = "inset(0 " + Math.max(0, W - x) + "px 0 " + gl + "px)";

			if (++tick % 4 === 0) shuffle();
			var k = Math.sin(Math.min(1, fx.p * 1.15) * Math.PI);
			bands.forEach(function (b) {
				b.pic.style.transform = "translateX(" + (b.off * k) + "px)";
			});
		};
		draw();

		gsap.to(fx, {
			p: 1,
			duration: 1.9,
			ease: "power1.inOut",
			onUpdate: draw,
			onComplete: function () {
				glass.remove();
				window.removeEventListener("resize", size);
			},
			scrollTrigger: {
				trigger: photo,
				start: "top 80%",
				toggleActions: "play none none none"
			}
		});
	});
}


/*
	about-1 — the photo slider, autoplay every 4s (waits on hover)
*/
function agAbout1Slider() {

	// a single photo (home 3) has no wrapper; Swiper throws on it and stops every call after this one
	if (!document.querySelector(".ax-about-1-slider .swiper-wrapper")) return;

	new Swiper(".ax-about-1-slider", {
		slidesPerView: 1,
		speed: 900,
		rewind: true,
		autoplay: prefersReducedMotion() ? false : { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
		navigation: {
			prevEl: ".ax-about-1-prev",
			nextEl: ".ax-about-1-next"
		}
	});
}


/*
	about-1 — the three number cards slide down and open (clip-path) with the scroll, from 1200px up only
*/
function agAbout1Stats() {

	var cards = gsap.utils.toArray(".ax-about-1-stat");
	if (!cards.length || prefersReducedMotion()) return;

	gsap.matchMedia().add("(min-width: 1200px)", function () {

		cards.forEach(function (card) {

			gsap.fromTo(card, { y: -70, clipPath: "inset(0% 0% 100% 0%)" }, {
				y: 0,
				clipPath: "inset(0% 0% 0% 0%)",
				ease: "none",
				scrollTrigger: {
					trigger: card,
					start: "top 92%",
					end: "top 60%",
					scrub: 1
				}
			});
		});
	});
}


/*
	about-1 — the five half circles grow from the top middle when the section comes into view
*/
function agAbout1Lines() {

	var area = document.querySelector(".ax-about-1-area");
	var lines = gsap.utils.toArray(".ax-about-1-line");
	if (!area || !lines.length || prefersReducedMotion()) return;

	gsap.from(lines, {
		scale: 0,
		opacity: 0,
		transformOrigin: "50% 50%",
		duration: 2,
		ease: "power3.out",
		stagger: .18,
		clearProps: "transform,opacity",
		scrollTrigger: { trigger: area, start: "top 75%", toggleActions: "play none none none" }
	});
}


/*
	service-1 — the card slider: 3 / 2 / 1 cards a view, loops with the arrows
*/
function agService1Slider() {

	if (!document.querySelector(".ax-service-1-slider")) return;

	new Swiper(".ax-service-1-slider", {
		slidesPerView: 1,
		spaceBetween: 16,
		speed: 800,
		rewind: true,
		navigation: {
			prevEl: ".ax-service-1-prev",
			nextEl: ".ax-service-1-next"
		},
		breakpoints: {
			768: { slidesPerView: 2, spaceBetween: 24 },
			1200: { slidesPerView: 3, spaceBetween: 28 }
		}
	});
}


/*
	service-1 — the picture of the wide card moves inside it (±7.5%) while the card is scrolled
*/
function agService1Parallax() {

	var box = document.querySelector(".ax-service-1-big");
	var img = document.querySelector(".ax-service-1-big-img");
	if (!box || !img || prefersReducedMotion()) return;

	gsap.fromTo(img, { yPercent: -7.5 }, {
		yPercent: 7.5,
		ease: "none",
		scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true }
	});
}


/*
	client-1 — the four cross-hair lines are drawn one after another when the logo row comes into view
*/
function agClient1Lines() {

	var row = document.querySelector(".ax-client-1-row");
	var lines = gsap.utils.toArray(".ax-client-1-line");
	if (!row || !lines.length || prefersReducedMotion()) return;

	var tl = gsap.timeline({
		defaults: { duration: 1.6, ease: "power2.inOut" },
		scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none none" },
		onComplete: function () {
			gsap.set(lines, { clearProps: "transform" });
		}
	});

	lines.forEach(function (line, i) {
		tl.from(line, line.classList.contains("is-v") ? { scaleY: 0 } : { scaleX: 0 }, i * .2);
	});
}


/*
	project-1 — the project slider; the tabs filter its cards by data-category
*/
function agProject1Slider() {

	var el = document.querySelector(".ax-project-1-slider");
	if (!el) return;

	var slides = Array.prototype.slice.call(el.querySelectorAll(".swiper-slide"));
	var tabs = Array.prototype.slice.call(document.querySelectorAll(".ax-project-1-tab"));
	var empty = document.querySelector(".ax-project-1-empty");

	var swiper = new Swiper(el, {
		slidesPerView: "auto",
		spaceBetween: 16,
		slidesOffsetBefore: 12,
		speed: 800,
		grabCursor: true,
		navigation: {
			prevEl: ".ax-project-1-prev",
			nextEl: ".ax-project-1-next"
		},
		breakpoints: {
			768: { spaceBetween: 24, slidesOffsetBefore: 24 },
			1200: { spaceBetween: 32, slidesOffsetBefore: -180 },
			1400: { slidesOffsetBefore: -200 },
			1600: { slidesOffsetBefore: -212 }
		}
	});

	tabs.forEach(function (tab) {
		tab.addEventListener("click", function () {

			var filter = tab.getAttribute("data-filter");
			var list = slides.filter(function (slide) {
				return filter === "all" || slide.getAttribute("data-category").split(" ").indexOf(filter) > -1;
			});

			tabs.forEach(function (other) {
				other.classList.toggle("is-active", other === tab);
			});

			swiper.removeAllSlides();
			swiper.appendSlide(list);
			swiper.update();
			swiper.slideTo(0, 0);

			if (empty) empty.classList.toggle("is-show", !list.length);

			if (!prefersReducedMotion() && list.length) {
				gsap.fromTo(list, { y: 40, opacity: 0 }, {
					y: 0,
					opacity: 1,
					duration: .7,
					ease: "power3.out",
					stagger: .1,
					clearProps: "transform,opacity"
				});
			}
		});
	});
}


/*
	project-1 — head text and button, building and tabs come up when they scroll into view
*/
function agProject1In() {

	var area = document.querySelector(".ax-project-1-area");
	if (!area || prefersReducedMotion()) return;

	var head = area.querySelector(".ax-project-1-head");
	var headItems = gsap.utils.toArray(".ax-project-1-text, .ax-project-1-head .btn-elm", area);
	var bg = area.querySelector(".ax-project-1-bg");
	var tabsBox = area.querySelector(".ax-project-1-tabs");
	var tabs = gsap.utils.toArray(".ax-project-1-tab", area);

	if (head && headItems.length) {
		gsap.from(headItems, {
			y: 40,
			opacity: 0,
			duration: 1,
			delay: .3,
			ease: "power3.out",
			stagger: .2,
			clearProps: "transform,opacity",
			scrollTrigger: { trigger: head, start: "top 85%", toggleActions: "play none none none" }
		});
	}

	if (bg) {
		gsap.from(bg, {
			scale: .5,
			opacity: 0,
			transformOrigin: "50% 100%",
			duration: 1.8,
			ease: "power3.out",
			clearProps: "transform,opacity",
			scrollTrigger: { trigger: bg, start: "top 90%", toggleActions: "play none none none" }
		});
	}

	if (tabsBox && tabs.length) {
		// no css transition while gsap moves them
		gsap.set(tabs, { transition: "none" });

		gsap.from(tabs, {
			y: 24,
			opacity: 0,
			duration: .8,
			delay: .2,
			ease: "power3.out",
			stagger: .08,
			clearProps: "transform,opacity,transition",
			scrollTrigger: { trigger: tabsBox, start: "top 92%", toggleActions: "play none none none" }
		});
	}
}


/*
	contact-1 — the four lines are drawn, the big words and the info card wipe in from the left
*/
function agContact1In() {

	var area = document.querySelector(".ax-contact-1-area");
	if (!area || prefersReducedMotion()) return;

	var lines = gsap.utils.toArray(".ax-contact-1-line", area);
	var big = area.querySelector(".ax-contact-1-big");
	var words = gsap.utils.toArray(".ax-contact-1-big-word", area);
	var card = area.querySelector(".ax-contact-1-big-row .ax-contact-1-info");

	if (lines.length) {
		var linesTl = gsap.timeline({
			defaults: { duration: 1.6, ease: "power2.inOut" },
			scrollTrigger: { trigger: area, start: "top 75%", toggleActions: "play none none none" },
			onComplete: function () {
				gsap.set(lines, { clearProps: "transform" });
			}
		});

		lines.forEach(function (line, i) {
			linesTl.from(line, line.classList.contains("is-left") || line.classList.contains("is-right") ? { scaleY: 0 } : { scaleX: 0 }, i * .2);
		});
	}

	if (big && words.length) {
		var wipe = { clipPath: "inset(0 100% 0 0)", x: -60, ease: "power3.out" };
		var bigTl = gsap.timeline({
			scrollTrigger: { trigger: big, start: "top 92%", toggleActions: "play none none none" },
			onComplete: function () {
				gsap.set(words.concat(card || []), { clearProps: "clipPath,transform" });
			}
		});

		bigTl.from(words[0], Object.assign({ duration: 1.2 }, wipe));
		if (card) bigTl.from(card, Object.assign({ duration: 1.1 }, wipe), "-=.8");
		if (words[1]) bigTl.from(words[1], Object.assign({ duration: 1.2 }, wipe), "-=.9");
	}
}


/*
	team-1 — the cards slide up and wipe in one after another; subtitle, text and button come up
*/
function agTeam1In() {

	var area = document.querySelector(".ax-team-1-area");
	if (!area || prefersReducedMotion()) return;

	var subtitle = area.querySelector(".ax-team-1-head .ax-subtitle-1");
	var cards = gsap.utils.toArray(".ax-team-1-card", area);
	var side = area.querySelector(".ax-team-1-side");

	if (subtitle) {
		gsap.from(subtitle, {
			y: 30,
			opacity: 0,
			duration: .8,
			ease: "power3.out",
			clearProps: "transform,opacity",
			scrollTrigger: { trigger: subtitle, start: "top 90%", toggleActions: "play none none none" }
		});
	}

	cards.forEach(function (card, i) {
		gsap.fromTo(card, { y: 90, clipPath: "inset(100% 0% 0% 0%)" }, {
			y: 0,
			clipPath: "inset(0% 0% 0% 0%)",
			duration: 1.1,
			// later by its place in the row
			delay: (i % 3) * .15,
			ease: "power3.out",
			clearProps: "transform,clipPath",
			scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none none" }
		});
	});

	if (side) {
		gsap.from(gsap.utils.toArray(".ax-team-1-text, .btn-elm", side), {
			y: 40,
			opacity: 0,
			duration: 1,
			ease: "power3.out",
			stagger: .2,
			clearProps: "transform,opacity",
			scrollTrigger: { trigger: side, start: "top 90%", toggleActions: "play none none none" }
		});
	}
}


/*
	process-1 — from 1400px the section is pinned and the steps slide in with the scroll (the arc follows), under 1400px each step slides in on view
*/
function agProcess1Steps() {

	var area = document.querySelector(".ax-process-1-area");
	if (!area || prefersReducedMotion()) return;

	var steps = gsap.utils.toArray(".ax-process-1-step", area);
	var ring = area.querySelector(".ax-process-1-ring.is-active");
	if (!steps.length) return;

	// arc angles of the steps (degrees from 12 o'clock)
	var angles = [33.5, 70.8, 100.7, 135.5];

	// the words come up when the section scrolls into view
	gsap.from(gsap.utils.toArray(".ax-process-1-head .ax-subtitle-1, .ax-process-1-text, .ax-process-1-foot .btn-elm", area), {
		y: 40,
		opacity: 0,
		duration: 1,
		delay: .3,
		ease: "power3.out",
		stagger: .2,
		clearProps: "transform,opacity",
		scrollTrigger: { trigger: area, start: "top 70%", toggleActions: "play none none none" }
	});

	var mm = gsap.matchMedia();

	mm.add("(min-width: 1400px)", function () {

		var tl = gsap.timeline({
			scrollTrigger: {
				trigger: area,
				start: function () {
					return area.offsetHeight >= window.innerHeight ? "top top" : "center center";
				},
				end: "+=220%",
				pin: true,
				scrub: 0.6,
				anticipatePin: 1,
				invalidateOnRefresh: true,
				// measured first, so the titles below count the space of the pin
				refreshPriority: 1
			}
		});

		if (ring) gsap.set(ring, { "--ax-process-1-arc": "0deg" });

		steps.forEach(function (step, i) {
			// fromTo, not from: with invalidateOnRefresh a from() would take the off-screen place
			tl.fromTo(step, {
				x: function () {
					return window.innerWidth;
				}
			}, {
				x: 0,
				duration: 1,
				ease: "power2.out"
			}, i);

			if (ring) {
				tl.fromTo(ring, {
					"--ax-process-1-arc": (i ? angles[Math.min(i - 1, angles.length - 1)] : 0) + "deg"
				}, {
					"--ax-process-1-arc": angles[Math.min(i, angles.length - 1)] + "deg",
					duration: 1,
					ease: "none"
				}, i);
			}
		});

		// the steps rest for the end of the pin
		tl.to({}, { duration: .5 });
	});

	mm.add("(max-width: 1399px)", function () {

		steps.forEach(function (step) {
			gsap.from(step, {
				x: function () {
					return window.innerWidth;
				},
				duration: 1,
				ease: "power3.out",
				clearProps: "transform",
				scrollTrigger: { trigger: step, start: "top 88%", toggleActions: "play none none none" }
			});
		});
	});
}


/*
	choose-1 — the pictures wipe or slide in once when they scroll into view
*/
function agChoose1In() {

	var grid = document.querySelector(".ax-choose-1-grid");
	if (!grid || prefersReducedMotion()) return;

	var photo = grid.querySelector(".ax-choose-1-photo");
	var building = grid.querySelector(".ax-choose-1-card-pic.is-building");
	var cuts = gsap.utils.toArray(".ax-choose-1-card-pic.is-cut", grid);

	// wipe a picture in, its image zooms out
	function wipe(box, hidden, trigger) {
		var img = box.querySelector("img");

		gsap.timeline({
			scrollTrigger: { trigger: trigger || box, start: "top 85%", toggleActions: "play none none none" },
			onComplete: function () {
				gsap.set([box, img], { clearProps: "clipPath,transform" });
			}
		})
		.fromTo(box, { clipPath: hidden }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" }, 0)
		.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0);
	}

	if (photo) wipe(photo, "inset(0% 100% 0% 0%)");

	cuts.forEach(function (cut) {
		wipe(cut, "inset(0% 0% 100% 0%)");
	});

	if (building) {
		gsap.from(building, {
			xPercent: 100,
			duration: 1.3,
			ease: "power3.out",
			clearProps: "transform",
			scrollTrigger: { trigger: building.parentNode, start: "top 85%", toggleActions: "play none none none" }
		});
	}
}


/*
	testimonial-1 — seven avatars in a row (data-pos -3 to 3), the middle one is shown; a click, a dot or the autoplay (5s) turns the row
*/
function agTestimonial1Slider() {

	var slider = document.querySelector(".ax-testimonial-1-slider");
	if (!slider) return;

	var avatars = Array.prototype.slice.call(slider.querySelectorAll(".ax-testimonial-1-avatar"));
	var quotes = Array.prototype.slice.call(slider.querySelectorAll(".ax-testimonial-1-quote"));
	var names = Array.prototype.slice.call(slider.querySelectorAll(".ax-testimonial-1-name"));
	var dots = Array.prototype.slice.call(slider.querySelectorAll(".ax-testimonial-1-dot"));

	var total = avatars.length;
	var half = Math.floor(total / 2);
	var active = half;
	var timer = null;

	// the round pictures follow the slider: 3 copies of the list in a track, reset to the middle one after a move
	var picsBox = document.querySelector(".ax-testimonial-1-pics");
	var picsList = picsBox ? picsBox.querySelector(".ax-testimonial-1-pics-list") : null;
	var picsTrack = null;
	var picsCount = picsList ? picsList.children.length : 0;
	var picsMoved = 0;

	if (picsList && picsCount) {
		picsTrack = document.createElement("div");
		picsTrack.className = "ax-testimonial-1-pics-track";

		var picsBefore = picsList.cloneNode(true);
		var picsAfter = picsList.cloneNode(true);

		picsBox.insertBefore(picsTrack, picsList);
		picsTrack.appendChild(picsBefore);
		picsTrack.appendChild(picsList);
		picsTrack.appendChild(picsAfter);
	}

	// y of the track when picture `moved` is in the middle
	function picsY(moved) {
		var box = picsBox.parentNode;
		var size = picsList.children[0].offsetHeight;
		return (box.offsetHeight - size) / 2 - picsList.offsetHeight - moved * size;
	}

	function picsPlace() {
		if (!picsTrack || !picsList.children[0].offsetHeight) return;
		picsMoved = ((picsMoved % picsCount) + picsCount) % picsCount;
		gsap.set(picsTrack, { y: picsY(picsMoved) });
	}

	function picsMove(step) {
		if (!picsTrack || !step || !picsList.children[0].offsetHeight) return;

		picsMoved += step;

		if (prefersReducedMotion()) {
			picsPlace();
			return;
		}

		gsap.to(picsTrack, {
			y: picsY(picsMoved),
			duration: 1.2,
			ease: "power3.inOut",
			overwrite: true,
			onComplete: picsPlace
		});
	}

	function show(index) {

		var before = active;

		active = (index + total) % total;

		// shortest way to the new one (-3 to 3), the pictures go with it
		picsMove(((active - before + total + half) % total) - half);

		avatars.forEach(function (avatar, i) {
			var pos = ((i - active + total + half) % total) - half;
			var before = parseInt(avatar.getAttribute("data-pos"), 10);

			avatar.classList.toggle("is-jump", Math.abs(pos - before) > half);
			avatar.setAttribute("data-pos", pos);
		});

		quotes.forEach(function (el, i) {
			el.classList.toggle("is-active", i === active);
		});

		names.forEach(function (el, i) {
			el.classList.toggle("is-active", i === active);
		});

		dots.forEach(function (el, i) {
			el.classList.toggle("is-active", i === active);
		});
	}

	function play() {
		if (prefersReducedMotion()) return;
		stop();
		timer = setInterval(function () {
			show(active + 1);
		}, 5000);
	}

	function stop() {
		if (timer) clearInterval(timer);
		timer = null;
	}

	avatars.forEach(function (avatar, i) {
		avatar.addEventListener("click", function () {
			show(i);
		});
		avatar.addEventListener("keydown", function (e) {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				show(i);
			}
		});
	});

	dots.forEach(function (dot, i) {
		dot.addEventListener("click", function () {
			show(i);
		});
	});

	slider.addEventListener("mouseenter", stop);
	slider.addEventListener("mouseleave", play);

	picsPlace();
	window.addEventListener("resize", picsPlace);

	play();
}


/*
	footer-1 — the "Get in Touch" house rises from below with the scroll (scrub)
*/
function axFooter1Touch() {

	var area = document.querySelector(".ax-footer-1-area");
	var card = area ? area.querySelector(".ax-footer-1-touch") : null;

	if (!card || prefersReducedMotion()) return;

	var mm = gsap.matchMedia();

	// how low the card waits (px)
	[
		["(min-width: 1200px)", 260],
		["(max-width: 1199px)", 50]
	].forEach(function (item) {
		mm.add(item[0], function () {
			gsap.fromTo(card, { y: item[1] }, {
				y: 0,
				ease: "none",
				scrollTrigger: { trigger: area, start: "top bottom", end: "top 20%", scrub: true }
			});
		});
	});
}


/*
	page lifecycle
*/
function afterPreloader() {
	if (agHero1First) agHero1First.play();
	if (agHero2First) agHero2First.play();
	if (agHero3First) agHero3First.play();
	if (ppHero1First) ppHero1First.play();
	if (ppHero2First) ppHero2First.play();
	if (ppHero3Start) ppHero3Start();
	ppHero2Floats.forEach(function (tween) {
		tween.play();
	});
	ppHero1Floats.forEach(function (tween) {
		tween.play();
	});
	if (ttHero1First) ttHero1First.play();
	ttHero1Floats.forEach(function (tween) {
		tween.play();
	});
	if (ttHero2First) ttHero2First.play();
	ttHero2Floats.forEach(function (tween) {
		tween.play();
	});
	if (ttHero3First) ttHero3First.play();

	// titles that waited behind the preloader (main-common.js) come in
	(window.waTextEffectWaiting || []).forEach(function (tl) {
		tl.play();
	});
}

function afterPageLoad() {
	if ($(".wow").length) {
		new WOW({
			boxClass: "wow",
			animateClass: "animated",
			offset: 100,
			mobile: true,
			live: true
		}).init();
	}
}

window.addEventListener("load", function () {

	ScrollTrigger.refresh();

	if (ppPreloader) {
		ppPreloader.done();
	} else {
		afterPreloader();
	}

	afterPageLoad();
});

/*
	contact-2 + hero-3 — the select of the form becomes a nice-select
*/
function axContact2Select() {
	if ($.fn.niceSelect) $(".ax-contact-2-select, .ax-hero-3-select").niceSelect();
}

/*
	award-2 — the awards list: the row under the mouse (or touched) opens, its cup stands up
*/
function agAward2List() {

	var area = document.querySelector(".ax-award-2-area");
	if (!area) return;

	var items = area.querySelectorAll(".ax-award-2-item");

	function open(i) {
		items.forEach(function (item, n) {
			item.classList.toggle("is-active", n === i);
		});
	}

	items.forEach(function (item, i) {
		item.addEventListener("mouseenter", function () { open(i); });
		item.addEventListener("focusin", function () { open(i); });
		item.addEventListener("click", function () { open(i); });
	});
}

/*
	testimonial-2 — the words slide, the two arrow panels go back and forward, it plays on its own and stops under the mouse
*/
function agTestimonial2Slider() {

	var el = document.querySelector(".ax-testimonial-2-slider");
	if (!el || typeof Swiper === "undefined") return;

	new Swiper(el, {
		loop: true,
		speed: 700,
		autoplay: prefersReducedMotion() ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
		navigation: {
			prevEl: ".ax-testimonial-2-arrow.is-prev",
			nextEl: ".ax-testimonial-2-arrow.is-next"
		}
	});
}

/*
	testimonial-2 — over the slider a photo follows the mouse (smoothed), the one of the slide under it; not on touch screens
*/
function agTestimonial2Follow() {

	var box = document.querySelector(".ax-testimonial-2-box");
	if (!box || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;

	var slider = box.querySelector(".ax-testimonial-2-slider");
	var follow = box.querySelector(".ax-testimonial-2-follow");
	if (!slider || !follow) return;

	var imgs = follow.querySelectorAll(".ax-testimonial-2-follow-img");
	var xTo = gsap.quickTo(follow, "x", { duration: .6, ease: "power3" });
	var yTo = gsap.quickTo(follow, "y", { duration: .6, ease: "power3" });
	var current = 0;

	// the position in the box; the first one jumps, the rest glide
	function place(e, jump) {
		var r = box.getBoundingClientRect();
		var x = e.clientX - r.left;
		var y = e.clientY - r.top;
		if (jump) gsap.set(follow, { x: x, y: y });
		else { xTo(x); yTo(y); }
	}

	slider.addEventListener("mouseenter", function (e) {
		place(e, true);
		follow.classList.add("is-on");
	});

	// the slides are cloned by the loop, so the slide under the mouse is found from the target
	slider.addEventListener("mousemove", function (e) {
		var slide = e.target.closest(".ax-testimonial-2-slide");
		var i = slide ? parseInt(slide.getAttribute("data-follow"), 10) : current;
		if (i !== current && imgs[i]) {
			imgs[current].classList.remove("is-active");
			imgs[i].classList.add("is-active");
			current = i;
		}
		place(e, false);
	});

	slider.addEventListener("mouseleave", function () {
		follow.classList.remove("is-on");
	});
}

// faq-2 — the questions, one open at a time (CSS grid rows do the height)
function agFaq2Accordion() {
	var list = document.querySelector(".ax-faq-2-list");
	if (!list) return;

	function set(item, open) {
		item.classList.toggle("is-open", open);
		item.querySelector(".ax-faq-2-btn").setAttribute("aria-expanded", open);
	}

	list.addEventListener("click", function (e) {
		var btn = e.target.closest(".ax-faq-2-btn");
		if (!btn) return;
		var item = btn.closest(".ax-faq-2-item");
		var open = !item.classList.contains("is-open");
		list.querySelectorAll(".ax-faq-2-item.is-open").forEach(function (it) { set(it, false); });
		set(item, open);
	});
}

// faq-2 — the "Still Have Questions?" card grows from its bottom right corner when the picture scrolls into view
function agFaq2Cta() {
	var media = document.querySelector(".ax-faq-2-media");
	var cta = document.querySelector(".ax-faq-2-cta");
	if (!media || !cta || prefersReducedMotion()) return;

	// the trigger is the picture, the card itself shrinks while it is hidden
	gsap.from(cta, {
		scale: 0,
		transformOrigin: "100% 100%",
		duration: 1.2,
		ease: "power3.out",
		clearProps: "transform",
		scrollTrigger: { trigger: media, start: "top 45%", toggleActions: "play none none none" }
	});
}

// gallery-3 — the photos use wa-glass-reveal; the badge spins open when it scrolls into view, a little after the first row
function agGallery3In() {

	var sticker = document.querySelector(".ax-gallery-3-sticker");
	if (!sticker || prefersReducedMotion()) return;

	gsap.from(sticker, {
		scale: 0,
		rotation: -180,
		duration: 1.2,
		delay: .3,
		ease: "back.out(1.6)",
		clearProps: "transform",
		scrollTrigger: { trigger: sticker, start: "top 85%", toggleActions: "play none none none" }
	});
}

// measure first, so a later trigger does not kill the passed ones (pin error)
ScrollTrigger.refresh();

agHero1Intro();
ttHero1Intro();
ttHero2Intro();
ttHero3Intro();
ttContact3Select();
ttContact3Intro();
ttHero1Booking();
ttDesti1Slider();
ttDesti1Plane();
ttDesti1Lines();
ttDesti2Slider();
ttDesti2Plane();
ttDesti2Balloon();
ttPackage2Shapes();
ttAbout2Shape();
ttAbout2Imgs();
ttAbout2Stats();
ttOffer2Intro();
ttPackage2Fan();
ttFaq2Art();
ppFeature1Intro();
ppService1Slider();
ppAbout1Intro();
ppAbout2Intro();
ppChoose1Intro();
ppPrice1Intro();
ppWhy1Intro();
ppCat1Slider();
ppOffer2Intro();
ppTeam2Cards();
ppTeam2Shapes();
ppProduct2Slider();
ppPortfolio2Cards();
ppCta2Pics();
ppDiscount2();
ppTesti2Intro();
ppFaq2();
ppPortfolio1Brush();
ppStep1Intro();
ppBlog1Intro();
ppDeal3Intro();
ppFooter3Intro();
ppCta1Intro();
ppService1BgDraw();
ttAbout1Drift();
ttAbout1Photos();
ttAbout1Float();
ttAbout1Avatars();
ttTour1Float();
ttChoose1Scroll();
ttChoose1Float();
ttCat1Slider();
ttTeam1Drop();
ttStep1Pin();
ttStep1Plane();
ttStep1Float();
ttPackage1Slider();
ttPackage2Filter();
ttAbout2Counters();
ttExp2Photos();
ttTesti2Slider();
ttFaq2Accordion();
ttGallery2Swap();
ttTesti1Marquee();
ttCta1Intro();
ttFoot1Intro();
ttFoot2Intro();
ttFoot3Intro();
agHero2Slider();
agHero2Intro();
agHero3Intro();
agHero3Parallax();
agService3Scroll();
agService2Accordion();
agAbout2Tabs();
agExperience2Ring();
agGlassReveal();
agAbout1Slider();
agAbout1Stats();
agAbout1Lines();
agService1Slider();
agService1Parallax();
agClient1Lines();
agProject1Slider();
agProject1In();
agContact1In();
axContact2Select();
agAward2List();
agTestimonial2Slider();
agTestimonial2Follow();
agFaq2Accordion();
agFaq2Cta();
agGallery3In();
agTeam1In();
agProcess1Steps();
agChoose1In();
agTestimonial1Slider();
axFooter1Touch();

})(jQuery);

