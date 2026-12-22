jQuery(document).ready(function(e) {
        !(function(e) {
            e.fn.meaCodesAccessibilityModule = function(a, t, c, i, n) {
                const o = e(this);

                function s() {
                    e(".meaAccessibility_fieldTriger", o).each(function() {
                        const a = e(this).parent();
                        a.hasClass("meaAccessibility_fieldActive") && a.removeClass("meaAccessibility_fieldActive");
                    });
                }
                if (!o.length || o.data("meaAccessibilityInitialized")) return;
                o.data("meaAccessibilityInitialized", true);
                const primary = e("#meaAccessibility_externalToggle");
                const launchers = primary.add(".openmeaAcccessibilityWidget");
                const toggles = launchers.add(e(".meaAccessibility_propertiesToggle", o));
                let opener;
                const noticeLink = o.find("#gdprNoticeLink")[0];
                const notice = o.find("#gdprNoticeModal")[0];
                const noticeClose = o.find(".meaAccessibility_close")[0];

                function setNoticeOpen(open, restoreFocus) {
                    notice.style.display = open ? "block" : "none";
                    noticeLink.classList.toggle("active", open);
                    if (open) noticeClose.focus();
                    else if (restoreFocus) noticeLink.focus();
                }

                if (noticeLink && notice && noticeClose) {
                    noticeLink.addEventListener("click", function(event) {
                        event.preventDefault();
                        setNoticeOpen(true);
                    });
                    noticeClose.addEventListener("click", function() {
                        setNoticeOpen(false, true);
                    });
                    notice.addEventListener("click", function(event) {
                        if (event.target === notice) setNoticeOpen(false, true);
                    });
                }

                function setOpen(open, control) {
                    if (open) opener = o[0].contains(control) ? primary[0] : control;
                    if (!open && noticeLink && notice && noticeClose) setNoticeOpen(false);
                    o.toggleClass("meaAccessibility_widgetOpen", open).css("display", open ? "block" : "none");
                    if ("custom" === n) o.toggleClass("meaAccessibility_widgetHidden", !open);
                    toggles.attr("aria-expanded", String(open));
                    if (open && e(control).is(".openmeaAcccessibilityWidget")) {
                        o[0].focus();
                    } else if (!open && (control === undefined || o[0].contains(control))) {
                        const target = opener && document.contains(opener) ? opener : primary[0];
                        if (target) target.focus();
                    }
                }

                toggles.attr({"aria-controls": o[0].id, "aria-expanded": "false"}).on("click", function(event) {
                    event.preventDefault();
                    setOpen(!o.hasClass("meaAccessibility_widgetOpen"), this);
                });
                o.add(launchers).on("keydown", function(event) {
                    if (event.key === "Escape" && o.hasClass("meaAccessibility_widgetOpen")) {
                        event.preventDefault();
                        setOpen(false);
                    }
                });
                e(".meaAccessibility_closeWidget", o).on("click", function() {
                    setOpen(false);
                });
                var d = localStorage.getItem("meaAcM__fontSize");

                // Only background-image elements need inline overrides. Keep their original
                // declarations so disabling the feature restores the page's CSS cascade.
                const imageFilters = new Map();

                function l(a) {
                    if (a) {
                        e("div, section, span, a").each(function() {
                            if (imageFilters.has(this) || e(this).css("background-image") === "none") return;
                            const filter = getComputedStyle(this).filter;
                            imageFilters.set(this, {
                                value: this.style.getPropertyValue("filter"),
                                priority: this.style.getPropertyPriority("filter")
                            });
                            this.style.setProperty("filter", (filter === "none" ? "" : filter + " ") + "grayscale(100%)", "important");
                        });
                        e("body").addClass("meaAccessibility_grayscaleImg");
                    } else {
                        e("body").removeClass("meaAccessibility_grayscaleImg");
                        imageFilters.forEach(function(original, element) {
                            if (original.value) {
                                element.style.setProperty("filter", original.value, original.priority);
                            } else {
                                element.style.removeProperty("filter");
                            }
                        });
                        imageFilters.clear();
                    }
                }

                function m(a) {
                    a ? e("body").addClass("meaAccessibility_blackAndWhite") : e("body").removeClass("meaAccessibility_blackAndWhite");
                }

                function restoreImagePreferences() {
                    if (localStorage.getItem("meaAcM__grayscaleImages") === "true") {
                        e(".meaAcM__grayscaleImages").prop("checked", true);
                        l(true);
                    }
                    if (localStorage.getItem("meaAcM__blackAndWhite") === "true") {
                        e(".meaAcM__blackAndWhite").prop("checked", true);
                        m(true);
                    }
                }

                if (document.readyState === "complete") {
                    restoreImagePreferences();
                } else {
                    e(window).one("load", restoreImagePreferences);
                }
                d && (e(".meaAcM__fontSize input[value='" + d + "']").prop("checked", !0), e("body").removeClass("meaAccessibility_fontSizeS meaAccessibility_fontSizeNormal meaAccessibility_fontSizeL meaAccessibility_fontSizeXL meaAccessibility_fontSizeXXL").addClass(d)),
                    e(".meaAcM__fontSize input[type=radio]").change(function() {
                        var a = e(this).val();
                        e("body").removeClass("meaAccessibility_fontSizeS meaAccessibility_fontSizeNormal meaAccessibility_fontSizeL meaAccessibility_fontSizeXL meaAccessibility_fontSizeXXL").addClass(a),
                            (function(e) {
                                localStorage.setItem("meaAcM__fontSize", e);
                            })(a);
                    }),
                    e(document).ready(function() {
                        var a = localStorage.getItem("meaAcM__lineSpacing");
                        a && (e(".meaAcM__lineSpacing input[value='" + a + "']").prop("checked", !0), e("body").removeClass("meaAccessibility_LineHeightNormal meaAccessibility_lineHeight1 meaAccessibility_lineHeight2").addClass(a));
                    }),
                    e(".meaAcM__lineSpacing input[type=radio]").change(function() {
                        var a = e(this).val();
                        e("body").removeClass("meaAccessibility_LineHeightNormal meaAccessibility_lineHeight1 meaAccessibility_lineHeight2").addClass(a),
                            (function(e) {
                                localStorage.setItem("meaAcM__lineSpacing", e);
                            })(a);
                    }),
                    e(document).ready(function() {
                        var a = localStorage.getItem("meaAcM__letterSpacing");
                        a && (e(".meaAcM__letterSpacing input[value='" + a + "']").prop("checked", !0), e("body").removeClass("meaAccessibility_letterSpacingNormal meaAccessibility_letterSpacing1 meaAccessibility_letterSpacing2").addClass(a));
                    }),
                    e(".meaAcM__letterSpacing input[type=radio]").change(function() {
                        var a = e(this).val();
                        e("body").removeClass("meaAccessibility_letterSpacingNormal meaAccessibility_letterSpacing1 meaAccessibility_letterSpacing2").addClass(a),
                            (function(e) {
                                localStorage.setItem("meaAcM__letterSpacing", e);
                            })(a);
                    }),
                    e(document).ready(function() {
                        "true" === localStorage.getItem("meaAcM__dyslexieFont") &&
                            (e(".meaAcM__dyslexieFont").prop("checked", !0),
                                e(".top-adhd-box").remove(),
                                e(".bottom-adhd-box").remove(),
                                e("body").append("<div class='top-adhd-box'><div class='top-inner-adhd-box'></div></div><div class='bottom-adhd-box'><div class='bottom-inner-adhd-box'></div></div>"));
                    }),
                    e(".meaAcM__dyslexieFont").change(function() {
                        const n = e(this).prop("checked");
                        // Remove existing elements first to prevent duplicates
                        e(".top-adhd-box").remove();
                        e(".bottom-adhd-box").remove();
                        if (n) {
                            // Create new elements
                            var topBox = e("<div class='top-adhd-box'><div class='top-inner-adhd-box'></div></div>");
                            var bottomBox = e("<div class='bottom-adhd-box'><div class='bottom-inner-adhd-box'></div></div>");
                            e("body").append(topBox).append(bottomBox);
                        }
                        "session" === a ?
                            sendSessionAjax(t, c, i, "DyslexieFont", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__dyslexieFont", e);
                            })(n.toString());
                    }),
                    e(document).ready(function() {
                        "true" === localStorage.getItem("meaAcM__grayscale") && (e(".meaAcM__grayscale").prop("checked", !0), e("html").addClass("meaAccessibility_grayscale"));
                    }),
                    e(".meaAcM__grayscale").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            n ? e("html").addClass("meaAccessibility_grayscale") : e("html").removeClass("meaAccessibility_grayscale"),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "Grayscale", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__grayscale", e.toString());
                            })(n);
                        
                        // Create or remove filter overlay for grayscale effect
                        if (n) {
                            var filterOverlay = document.getElementById('meaAccessibility-filter-overlay');
                            if (!filterOverlay) {
                                filterOverlay = document.createElement('div');
                                filterOverlay.id = 'meaAccessibility-filter-overlay';
                                filterOverlay.className = 'meaAccessibility-filter-overlay';
                                document.body.appendChild(filterOverlay);
                            }
                        } else {
                            var filterOverlay = document.getElementById('meaAccessibility-filter-overlay');
                            if (filterOverlay) {
                                filterOverlay.remove();
                            }
                        }
                    }),
                    e(document).ready(function() {
                        "true" === localStorage.getItem("meaAcM__contrast") && (e(".meaAcM__contrast").prop("checked", !0), e("html").addClass("meaAccessibility_contrast"));
                    }),
                    e(".meaAcM__contrast").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            n ? e("html").addClass("meaAccessibility_contrast") : e("html").removeClass("meaAccessibility_contrast"),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "Contrast", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__contrast", e.toString());
                            })(n);
                        
                        // Create or remove filter overlay for contrast effect
                        if (n) {
                            var filterOverlay = document.getElementById('meaAccessibility-filter-overlay');
                            if (!filterOverlay) {
                                filterOverlay = document.createElement('div');
                                filterOverlay.id = 'meaAccessibility-filter-overlay';
                                filterOverlay.className = 'meaAccessibility-filter-overlay';
                                document.body.appendChild(filterOverlay);
                            }
                        } else {
                            var filterOverlay = document.getElementById('meaAccessibility-filter-overlay');
                            if (filterOverlay) {
                                filterOverlay.remove();
                            }
                        }
                    }),
                    e(document).ready(function() {
                        "true" === localStorage.getItem("meaAcM__negativ") && (e(".meaAcM__negativ").prop("checked", !0), e("html").addClass("meaAccessibility_negativ"));
                    }),
                    e(".meaAcM__negativ").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            n ? e("html").addClass("meaAccessibility_negativ") : e("html").removeClass("meaAccessibility_negativ"),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "Negativ", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__negativ", e.toString());
                            })(n);
                        
                        // Create or remove filter overlay for negative effect - same as modern-theme.php
                        if (n) {
                            var filterOverlay = document.getElementById('meacodes-filter-overlay');
                            if (!filterOverlay) {
                                filterOverlay = document.createElement('div');
                                filterOverlay.id = 'meacodes-filter-overlay';
                                filterOverlay.className = 'meacodes-filter-overlay';
                                document.body.appendChild(filterOverlay);
                            }
                            // Add the class to body like modern-theme.php
                            document.body.classList.add('meacodes-invert-colors');
                        } else {
                            var filterOverlay = document.getElementById('meacodes-filter-overlay');
                            if (filterOverlay) {
                                filterOverlay.remove();
                            }
                            // Remove the class from body like modern-theme.php
                            document.body.classList.remove('meacodes-invert-colors');
                        }
                    }),
                    e(document).ready(function() {
                        "true" === localStorage.getItem("meaAcM__underlinedLinks") && (e(".meaAcM__underlinedLinks").prop("checked", !0), e("body").addClass("meaAccessibility_aUnderlined"));
                    }),
                    e(".meaAcM__underlinedLinks").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            n ? e("body").addClass("meaAccessibility_aUnderlined") : e("body").removeClass("meaAccessibility_aUnderlined"),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "UnderlinedLinks", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__underlinedLinks", e.toString());
                            })(n);
                    }),
                    e(document).ready(function() {
                        "true" === localStorage.getItem("meaAcM__highlightLinks") && (e(".meaAcM__highlightLinks").prop("checked", !0), e("body").addClass("meaAccessibility_aHighlight"));
                    }),
                    e(".meaAcM__highlightLinks").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            n ? e("body").addClass("meaAccessibility_aHighlight") : e("body").removeClass("meaAccessibility_aHighlight"),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "HighlightLinks", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__highlightLinks", e.toString());
                            })(n);
                    }),
                    e(".meaAcM__grayscaleImages").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            l(n),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "GrayscaleImages", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__grayscaleImages", e.toString());
                            })(n);
                    }),
                    e(".meaAcM__blackAndWhite").change(function() {
                        var n = e(this).prop("checked");
                        s(),
                            m(n),
                            "session" === a ?
                            sendSessionAjax(t, c, i, "BlackAndWhite", n.toString()) :
                            (function(e) {
                                localStorage.setItem("meaAcM__blackAndWhite", e.toString());
                            })(n);
                    }),
                    e(".meaAccessibility_fieldTriger", o).on("click", function() {
                        var a = e(this).parent(),
                            t = a.hasClass("meaAccessibility_fieldActive");
                        e(".meaAccessibility_fieldTriger", o).each(function(t) {
                                a != e(this).parent() && e(this).parent().removeClass("meaAccessibility_fieldActive");
                            }),
                            t ? a.removeClass("meaAccessibility_fieldActive") : a.addClass("meaAccessibility_fieldActive");
                    }),
                    e(".meaAccessibility_resetChanges", o).click(function() {
                        e("body").removeClass(
                                "meaAccessibility_fontSizeS meaAccessibility_fontSizeL meaAccessibility_fontSizeXL meaAccessibility_fontSizeXXL meaAccessibility_dyslexic meaAccessibility_grayscale meaAccessibility_contrast meaAccessibility_negativ meaAccessibility_aUnderlined meaAccessibility_aHighlight meaAccessibility_grayscaleImg meaAccessibility_letterSpacing1 meaAccessibility_letterSpacing2 meaAccessibility_lineHeight1 meaAccessibility_lineHeight2 meaAccessibility_blackAndWhite"
                            ),
                            e("html").removeClass("meaAccessibility_grayscale meaAccessibility_contrast meaAccessibility_negativ"),
                            l(false),
                            e(".meaAcM__fontSize", o).find("input[value='meaAccessibility_fontSizeNormal']").prop("checked", !0),
                            e(".meaAcM__lineSpacing", o).find("input[value='meaAccessibility_LineHeightNormal']").prop("checked", !0),
                            e(".meaAcM__letterSpacing", o).find("input[value='meaAccessibility_letterSpacingNormal']").prop("checked", !0),
                            e(".meaAcM__dyslexieFont", o).prop("checked", !1),
                            e(".top-adhd-box").remove(),
                            e(".bottom-adhd-box").remove(),
                            e(".meaAcM__grayscale", o).prop("checked", !1),
                            e(".meaAcM__contrast", o).prop("checked", !1),
                            e(".meaAcM__negativ", o).prop("checked", !1),
                            e(".meaAcM__underlinedLinks", o).prop("checked", !1),
                            e(".meaAcM__highlightLinks", o).prop("checked", !1),
                            e(".meaAcM__grayscaleImages", o).prop("checked", !1),
                            e(".meaAcM__blackAndWhite", o).prop("checked", !1),
                            // These are the legacy plugin's complete preference keys, also used by old cookies.
                            [
                                "meaAcM__fontSize", "meaAcM__lineSpacing", "meaAcM__letterSpacing",
                                "meaAcM__dyslexieFont", "meaAcM__grayscale", "meaAcM__contrast",
                                "meaAcM__negativ", "meaAcM__underlinedLinks", "meaAcM__highlightLinks",
                                "meaAcM__grayscaleImages", "meaAcM__blackAndWhite"
                            ].forEach(function(key) {
                                eraseCookie(key);
                                localStorage.removeItem(key);
                            }),
                            "session" == a && sendSessionAjax(t, c, i, "eraseall", "data"),
                            s(),
                            location.reload();
                    });
            };
        })(e),
        e(document).ready(function() {
            const widget = e(".meaCodesAccessibilityModule");
            e("#meacodes_accessibility_module").prependTo("body");
            widget.removeClass("meaAccessibility_widgetBottomLeft meaAccessibility_widgetBottomRight meaAccessibility_widgetTopLeft meaAccessibility_widgetTopRight")
                .addClass(meaParams.selectedPosition)
                .meaCodesAccessibilityModule("cookie", "0", "477", "4103");
        });
    }),
    jQuery(document).ready(function(e) {
        var a = e(".meaAccessibility_propertiesToggle");
        a.length &&
            (e(".meaAccessibility_accessibility-text").hide(),
                e(".meaAccessibility_GDPR_btn").hide(),
                a.click(function() {
                    e(".meaAccessibility_accessibility-text").toggle(), e(".meaAccessibility_GDPR_btn").toggle(), e(".meaAccessibility_properties").removeClass("fade-in"), e(".meaAccessibility_properties")[0].offsetWidth, e(".meaAccessibility_properties").addClass("fade-in");
                }),
                e(".meaAccessibility_closeWidget").click(function() {
                    e(".meaAccessibility_accessibility-text").hide(), e(".meaAccessibility_GDPR_btn").hide(), e(".meaAccessibility_properties").removeClass("fade-in");
                }));
    }),
    jQuery(document).ready(function(e) {
        e(document).on("mousemove", function(a) {
            var t = a.clientY;
            e(".top-adhd-box").css("height", t - 50), e(".bottom-adhd-box").css("height", e(window).height() - t - 50);
        });
    });