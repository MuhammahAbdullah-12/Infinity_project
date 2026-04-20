/*
    * Show Pass 
    * Otp Input
    * Back Page
    * handle time
    * Datepicker 
    * Check Active
    * Change Value
    * Toggle Theme
    * Header Fixed
    * Touch Spin
    * Message
    * Modal Second
    * Counter
    * Input File
    * Preloader 
 */
(function ($) {
  "use strict";

  /* Show Pass
  ------------------------------------------------------------------------------------- */
  var showPass = function () {
    $(".show-pass").on("click", function () {
      $(this).toggleClass("active");
      if ($(".password-field").attr("type") == "password") {
        $(".password-field").attr("type", "text");
      } else if ($(".password-field").attr("type") == "text") {
        $(".password-field").attr("type", "password");
      }
    });

    $(".show-pass2").on("click", function () {
      $(this).toggleClass("active");
      if ($(".password-field2").attr("type") == "password") {
        $(".password-field2").attr("type", "text");
      } else if ($(".password-field2").attr("type") == "text") {
        $(".password-field2").attr("type", "password");
      }
    });
  };

  /* Otp Input
  ------------------------------------------------------------------------------------- */
  var otpInput = function () {
    if ($(".digit-group").length > 0) {
      $(".digit-group")
        .find("input")
        .each(function () {
          $(this).attr("maxlength", 1);
          $(this).on("keyup", function (e) {
            var valNum = $(this).val();
            var parent = $($(this).parent());

            if (e.keyCode === 8 || e.keyCode === 37) {
              var prev = parent.find("input#" + $(this).data("previous"));

              if (prev.length) {
                $(prev).select();
              }
            } else if (
              (e.keyCode >= 48 && e.keyCode <= 57) ||
              (e.keyCode >= 65 && e.keyCode <= 90) ||
              (e.keyCode >= 96 && e.keyCode <= 105) ||
              e.keyCode === 39
            ) {
              var next = parent.find("input#" + $(this).data("next"));
              if (!$.isNumeric(valNum)) {
                $(this).val("");
                return false;
              }

              if (next.length) {
                $(next).select();
              } else {
                if (parent.data("autosubmit")) {
                  parent.submit();
                }
              }
            }
          });
        });
    }
  };

  /* Back Page
  ------------------------------------------------------------------------------------- */
  var backPage = function () {
    $(".back-btn").on("click", function (e) {
      e.stopPropagation();
      e.preventDefault();
      window.history.go(-1);
    });
  };

  /* Datepicker  
  -------------------------------------------------------------------------------------*/
  var datePicker = function () {
    if ($("#datepicker1").length > 0) {
      $("#datepicker1").datepicker({
        firstDay: 1,
        dateFormat: "dd/mm/yy",
      });
    }
    if ($("#datepicker2").length > 0) {
      $("#datepicker2").datepicker({
        firstDay: 1,
        dateFormat: "dd/mm/yy",
      });
    }
  };

  /* Check Active 
  -------------------------------------------------------------------------*/
  var checkClick = function () {
    $(".flat-check-list").on("click", ".check-item", function () {
      $(this)
        .closest(".flat-check-list")
        .find(".check-item")
        .removeClass("active");
      $(this).addClass("active");
    });
    $(".flat-cb-list").on("click", ".cb-item", function () {
      $(this).toggleClass("active");
    });
    $(".check-icon").on("click", function () {
      $(this).toggleClass("active");
    });
    $(".tf-select").on("click", ".option", function () {
      $(this)
        .closest(".tf-select")
        .find(".current")
        .addClass("active");
    });
  };

  if ($(".nice-select").length > 0) {
    $(".select_js").niceSelect();
  }
  /* Change Value
  ------------------------------------------------------------------------------------- */
  var changeValue = function () {
    $(".language-val").click(function () {
      $(".text-val-language").text($(this).text());
    });

    $(".val-drop").click(function (event) {
      $(".text-val-drop").text($(this).find(".title-drop").text());
      $(".desc-val-drop").text($(this).find(".desc-drop").text());
    });

    $(".val-drop-form").click(function (event) {
      $(".text-val-form").text($(this).find(".title-form").text());
    });
  };

  /* Toggle Theme
  ------------------------------------------------------------------------------------- */
  var toggleTheme = function () {
    var toggle = $(".toggle-theme");

    if (localStorage.toggled === "dark-theme") {
      $("html").addClass("dark-theme");
      toggle.prop("checked", true);
      $('.logo-account img').attr('src', 'images/logo/logo-dark.png');
    } else {
      $("html").removeClass("dark-theme");
      toggle.prop("checked", false);
      $('.logo-account img').attr('src', 'images/logo/logo-light.png');
    }

    toggle.on("click", function () {
      if (localStorage.toggled !== "dark-theme") {
        $("html").addClass("dark-theme");
        localStorage.toggled = "dark-theme";
        toggle.prop("checked", true);
        $('.logo-account img').attr('src', 'images/logo/logo-dark.png');
      } else {
        $("html").removeClass("dark-theme");
        localStorage.toggled = "";
        toggle.prop("checked", false);
        $('.logo-account img').attr('src', 'images/logo/logo-light.png');
      }
    });
  };

  /* Toggle RTL
  ------------------------------------------------------------------------------------- */

  var RTL = function () {
    var isRTL = $("body").hasClass("rtl") || localStorage.getItem("dir") === "rtl";

    applyDir(isRTL ? "rtl" : "ltr");

    $(".toggle-rtl")
      .off("click")
      .on("click", function () {
        var nextRTL = !$("body").hasClass("rtl");
        localStorage.setItem("dir", nextRTL ? "rtl" : "ltr");
        applyDir(nextRTL ? "rtl" : "ltr");
      });
  }
  function applyDir(dir) {
    var useRTL = dir === "rtl";
    $("html").attr("dir", dir);
    $("body").toggleClass("rtl", useRTL);
    $("#switchRTLTheme").prop("checked", useRTL);
  }

  /* Header Fixed
 ------------------------------------------------------------------------------------- */
  var headerFixed = function () {
    if ($(".header").hasClass("fixed-top")) {
      var nav = $(".header");
      if (nav.length) {
        var offsetTop = nav.offset().top,
          headerHeight = nav.height(),
          injectSpace = $("<div>", {
            height: headerHeight,
          });
        injectSpace.hide();

        $(window).on("load scroll", function () {
          if ($(window).scrollTop() > 0) {
            nav.addClass("is-fixed");
            injectSpace.show();
          } else {
            nav.removeClass("is-fixed");
            injectSpace.hide();
          }
        });
      }
    }
  };

  /* Touch Spin
  ----------------------------------------------------------------------------------------- */
  var touchSpin = function () {
    if ($(".stepper").length > 0) {
      $(".stepper").TouchSpin();
    }
  };

  var showHomeChatToast = function (message) {
    var toastEl = document.getElementById("homeChatToast");
    var toastMessage = document.getElementById("homeChatToastMessage");

    if (toastMessage) {
      toastMessage.textContent = message;
    }

    if (toastEl && window.bootstrap && bootstrap.Toast) {
      bootstrap.Toast.getOrCreateInstance(toastEl).show();
    }
  };

  var prependHomeChatNotification = function (message) {
    var listNoti = $(".list-noti");
    var homeNotification =
      '<div class="box-noti home-chat-notification">' +
      '<a href="message.html" class="box-icon">' +
      '<img src="images/icon/google.png" alt="">' +
      "</a>" +
      '<div class="content">' +
      '<div class="title">' +
      '<div class="h7 text-dark"><a href="message.html">Career Chat</a> <span class="dot"></span><span class="body-6 text-dark-4">Assistant</span></div>' +
      "</div>" +
      '<p class="desc body-4 text-dark-4">' +
      message +
      ' <span class="dot away"></span><span class="body-6 text-dark-4">Just now</span></p>' +
      "</div>" +
      '<div class="more">' +
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M9.99984 3.25C10.5023 3.25 10.9165 3.66421 10.9165 4.16667C10.9165 4.66912 10.5023 5.08333 9.99984 5.08333C9.49738 5.08333 9.08317 4.66912 9.08317 4.16667C9.08317 3.66421 9.49738 3.25 9.99984 3.25Z" fill="#121927" stroke="#121927" stroke-width="1.5" />' +
      '<path d="M9.99984 14.9165C10.5023 14.9165 10.9165 15.3307 10.9165 15.8332C10.9165 16.3356 10.5023 16.7498 9.99984 16.7498C9.49738 16.7498 9.08317 16.3356 9.08317 15.8332C9.08317 15.3307 9.49738 14.9165 9.99984 14.9165Z" fill="#121927" stroke="#121927" stroke-width="1.5" />' +
      '<path d="M9.99984 9.0835C10.5023 9.0835 10.9165 9.49771 10.9165 10.0002C10.9165 10.5026 10.5023 10.9168 9.99984 10.9168C9.49738 10.9168 9.08317 10.5026 9.08317 10.0002C9.08317 9.49771 9.49738 9.0835 9.99984 9.0835Z" fill="#121927" stroke="#121927" stroke-width="1.5" />' +
      "</svg>" +
      "</div>" +
      "</div>";

    if (listNoti.length) {
      listNoti.prepend(homeNotification);
    }
  };

  var handleHomeChatMic = function () {
    var storageKey = "homeChatMicPermission";
    var sessionPermission = null;
    var activeInput = null;
    var recognition = null;
    var SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    var startRecognition = function ($input) {
      if (!SpeechRecognition) {
        showHomeChatToast("Voice input is not supported in this browser");
        return;
      }

      activeInput = $input;
      recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = function () {
        showHomeChatToast("Listening...");
      };

      recognition.onresult = function (event) {
        var transcript = "";
        var i;

        for (i = event.resultIndex; i < event.results.length; i += 1) {
          transcript += event.results[i][0].transcript;
        }

        if (activeInput) {
          activeInput.val($.trim(transcript));
        }
      };

      recognition.onerror = function (event) {
        var message = "Microphone access was not available";

        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          message = "Microphone access was denied";
        } else if (event.error === "no-speech") {
          message = "No speech detected. Try again";
        }

        showHomeChatToast(message);
      };

      recognition.onend = function () {
        recognition = null;
      };

      recognition.start();
    };

    $(".home-chat-mic").on("click", function () {
      var storedPermission = localStorage.getItem(storageKey);
      activeInput = $(this).closest(".career-chat-composer").find(".home-chat-input");

      if (storedPermission === "never") {
        showHomeChatToast("Microphone access is disabled for this chat");
        return;
      }

      if (sessionPermission === "once") {
        startRecognition(activeInput);
        return;
      }

      if (window.bootstrap && bootstrap.Modal) {
        bootstrap.Modal.getOrCreateInstance(
          document.getElementById("micPermissionModal")
        ).show();
      }
    });

    $(".mic-permission-option").on("click", function () {
      var permission = $(this).data("permission");
      var modalEl = document.getElementById("micPermissionModal");

      if (window.bootstrap && bootstrap.Modal && modalEl) {
        bootstrap.Modal.getOrCreateInstance(modalEl).hide();
      }

      if (permission === "always") {
        localStorage.setItem(storageKey, "always");
        sessionPermission = "always";
        return;
      }

      if (permission === "once") {
        sessionPermission = "once";
        startRecognition(activeInput);
        return;
      }

      if (permission === "never") {
        localStorage.setItem(storageKey, "never");
        showHomeChatToast("Microphone access disabled");
      }
    });
  };

  /* Message
 ------------------------------------------------------------------------------------- */
  var handleMessage = function () {
    $(".btn-message").on("click", function () {
      var $button = $(this);
      var $homeComposer = $button.closest(".career-chat-composer");
      var ipMessage = $homeComposer.length
        ? $homeComposer.find(".val-message")
        : $(".val-message");
      var messValue = ipMessage.val();

      if ($homeComposer.length) {
        if (messValue.length > 0) {
          prependHomeChatNotification("Message successfully sent");
          showHomeChatToast("Message successfully sent");
        }

        ipMessage.val("");
        return;
      }

      var currentTime = new Date();
      var hours = currentTime.getHours() >= 12 ? "PM" : "AM";
      var realTime =
        (currentTime.getHours() % 12) +
        ":" +
        currentTime.getMinutes() +
        " " +
        hours;

      var domMessage =
        '<div class="bubble bubble-me box-buble-me">' +
        '<div class="content">' +
        '<span class="time">' +
        realTime +
        "</span>" +
        '<p class="text-item start">' +
        messValue +
        "</p>" +
        "</div>" +
        "</div>";

      if (messValue.length > 0) {
        $(".chat-area").append(domMessage);
      }

      window.scrollTo(0, document.body.scrollHeight);
      ipMessage.val("");
    });
  };

  /* Modal Second
  ------------------------------------------------------------------------------------- */
  var clickModalSecond = function () {
    $(".btn-choose-page").click(function () {
      $("#modalPage").modal("show");
    });
    $(".btn-choose-component").click(function () {
      $("#modalComponent").modal("show");
    });
  };

  /* Counter
  -------------------------------------------------------------------------------------*/
  var flatCounter = function () {
    if ($(document.body).hasClass("counter-scroll")) {
      var a = 0;
      $(window).scroll(function () {
        var oTop = $(".tf-counter").offset().top - window.innerHeight;
        if (a === 0 && $(window).scrollTop() > oTop) {
          if ($().countTo) {
            $(".tf-counter")
              .find(".number")
              .each(function () {
                var to = $(this).data("to"),
                  speed = $(this).data("speed"),
                  dec = $(this).data("dec");
                $(this).countTo({
                  to: to,
                  speed: speed,
                  decimals: dec,
                });
              });
          }
          a = 1;
        }
      });
    }
  };

  /* Input File 
  -------------------------------------------------------------------------------------*/
  var inputUpload = function () {
    $("input[type=file]").change(function (e) {
      $(this)
        .parents(".boxuploadfile")
        .find(".file-name")
        .text(e.target.files[0].name);
    });
  };

  /* Preloader 
------------------------------------------------------------------------------------- */
  var preloader = function () {
    setTimeout(function () {
      $(".preload").fadeOut("slow", function () {
        $(this).remove();
      });
    }, 200);
  };

  $(function () {
    showPass();
    otpInput();
    backPage();
    datePicker();
    checkClick();
    changeValue();
    toggleTheme();
    headerFixed();
    touchSpin();
    handleHomeChatMic();
    handleMessage();
    clickModalSecond();
    flatCounter();
    inputUpload();
    RTL();
    preloader();
  });
})(jQuery);
