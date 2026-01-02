// jQuery(document).ready(function ($) {
//     "use strict";

// 	if($('#mailchimp_subscribe').length){

// 		$('#mailchimp_subscribe').submit(function(e) {
// 			e.preventDefault();
// 			var subc_email = $("#mailchimp_email").val();
// 			var apikey = $("#mailchimp_api_key").val();
// 			var listid = $("#mailchimp_list_id").val();
// 			var url = ajaxobject.ajaxurl;
// 			if (!valid_email_address(subc_email))  
// 			{
// 				$(".mailchimp_message").html('Please make sure you enter a valid email address.');
// 			}else{  
// 				$(".mailchimp_message").html("<span style='color:#7FFF00;'>Almost done, please check your email address to confirmation.</span>"); 

// 				jQuery.ajax({
// 						 type : "post",
// 						 url : ajaxobject.ajaxurl,
// 						 data : {'action': "catering_mailchimp_footer_subcription", apikey : apikey,listid:listid,subc_email:subc_email},
// 						 success: function(response) {

// 							 console.log(response);

// 							if(response=="success"){

// 								$("#mailchimp_email").val("");
// 								$(".mailchimp_message").html('<span style="color:#7FFF00;">You have successfully subscribed to our mailing list.</span>');
// 							}else {
// 							  $(".mailchimp_message").html('Please make sure you enter a valid email address.');  
// 							}
// 						}
// 				   });  
// 			}
// 			return false;
// 		});
// 	}
// });
// function valid_email_address(email){
// 	var pattern = new RegExp(/^[+a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/i);
// 	return pattern.test(email);
// }
jQuery(document).ready(function($) {
    "use strict";

    if ($('#mailchimp_subscribe').length) {
        $('#mailchimp_subscribe').submit(function(e) {
            e.preventDefault();
            var subc_email = $("#mailchimp_email").val();
            var apikey = $("#mailchimp_api_key").val();
            var listid = $("#mailchimp_list_id").val();
            console.log(subc_email);
            if (!valid_email_address(subc_email)) {
                $(".mailchimp_message").html('Please make sure you enter a valid email address.');
                return;
            }

            // $(".mailchimp_message").html("<span style='color:#7FFF00;'>Almost done, please check your email address to confirm.</span>");

            $.ajax({
                type: "post",
                url: ajaxobject.ajaxurl,
                data: {
                    action: "catering_mailchimp_footer_subcription",
                    apikey: apikey,
                    listid: listid,
                    subc_email: subc_email
                },
                success: function(response) {
                    console.log(response);
                    if (response.success) {
                        $("#mailchimp_email").val("");
                        $(".mailchimp_message").html('<span style="color:#7FFF00;">You have successfully subscribed to our mailing list.</span>');
                    } else {
                        $(".mailchimp_message").html('Error: ' + 'Mailchimp API not configured');
                    }
                },
                error: function(xhr) {
                    $(".mailchimp_message").html('An error occurred. Please try again.');
                }
            });
        });
    }

    function valid_email_address(email) {
        var pattern = /^[+a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;
        return pattern.test(email);
    }
});