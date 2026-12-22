(function($) {
    "use strict";
    $( document ).ready( function () { 
        $(".wpcf7-form input[type='reset']").closest('form').on('reset', function(event) {
          setTimeout(function() {
            cf7_logic_check($(this).closest("form"),$(this));
          }, 1);
        });
          $("body").on("change",".wpcf7-form input, .wpcf7-form select",function(event) {
            cf7_logic_check($(this).closest("form"),$(this));
          });
          $( "input" ).on( "cf7_logic", function( event ) {
            cf7_logic_check($(this).closest("form"), $(this));
          });
          $( ".wpcf7-form" ).each(function( index ) {
            cf7_logic_check($(this));
          });
          function cf7_logic_check(form, current_field =""){
            var data = form.find('.cf7_logic_data').data("logic");
            if( data != undefined && data){
                $.each( data, function( key, value ) { 
                    var check = cf7_logic_check_condition(value.when,value.condition,form);
                      cf7_show_hide(check,value.type,value.then,form);
                      if(current_field != ""){
                        var check_name_repeater = current_field.attr("name");
                        var names = check_name_repeater.split("__");
                        if(names !== undefined && names.length > 1){
                            var rand_name = "__"+names[1];
                            var condition = [];
                            var then = [];
                             $.each( value.condition, function( k, v ) { 
                                var add_name = v.name +rand_name;
                                var  condition_inner = {"name": add_name,"value":v.value,"equals":v.equals};
                                condition.push(condition_inner); 
                             })                    
                              $.each( value.then, function( kt, vt ) {
                                  var add_name_gr = vt +rand_name;
                                  then.push(add_name_gr);
                              })
                              var check = cf7_logic_check_condition(value.when,condition,form);
                              cf7_show_hide(check,value.type,then,form);
                        }
                      }
              })
            }
          }
          function cf7_show_hide(check, type ,then, form) {
             if( check ) {
                  $.each( then, function( key, value ) { 
                      if( type == "show" ) {
                          $("#"+value,form).removeClass('cf7-logic-hidden');
                      }else{
                          $("#"+value,form).addClass('cf7-logic-hidden');
                      }
                  })
              }else {
                $.each( then, function( key, value ) { 
                      if( type == "show" ) {
                          $("#"+value,form).addClass('cf7-logic-hidden');
                      }else{
                          $("#"+value,form).removeClass('cf7-logic-hidden');
                      }
                  })
              }
               var hide_name = [];
              $( ".cf7-group.cf7-logic-hidden input,.cf7-group.cf7-logic-hidden textarea",form ).each(function( index ) {
                  hide_name.push($(this).attr("name"));
              })
              $("input[name=_cf_logic]",form).val(hide_name.join("|"));
          }
          function cf7_logic_check_condition( when , condition, form) {
            if( when == "one" ) { 
                var check = false;
                $.each( condition, function( key, value ) {  
                    var name = value.name;
                    var equals = value.equals;
                    var content = value.value;
                    var type = $("input[name="+name+"]",form).attr("type");
                    if( type === undefined ) {
                      var type = $("input[name='"+name+"[]']",form).attr("type");
                    }
                    if( type =="checkbox" ){
                      $("input[name='"+name+"[]']:checked, input[name='"+name+"']:checked",form).each(function () {
                           var vl = $(this).val();
                           if( equals == "1" ) {
                              if( content == vl ){
                                check = true;
                                return;
                              }
                          }else if( equals == "3"  ) {
                            content = Number(content);
                            vl = Number(vl);
                              if( content < vl ){
                                check = true;
                                return;
                              }
                          }else if( equals == "4"  ) {
                            content = Number(content);
                            vl = Number(vl);
                            if( content <= vl ){
                                check = true;
                                return;
                              }
                          }else if( equals == "5"  ) {
                            content = Number(content);
                            vl = Number(vl);
                            if( content > vl ){
                                check = true;
                                return;
                              }
                          }else if( equals == "6"  ) {
                            content = Number(content);
                            vl = Number(vl);
                            if( content >= vl ){
                                check = true;
                                return;
                              }
                          }
                          else{
                              if( content != vl ){
                                check = true;
                                return;
                              }
                          }
                      });
                    }else if( type == "radio"){
                      var vl = $("input[name='"+name+"']:checked",form).val();
                    }else if( type === undefined ){
                      var vl = $("select[name="+name+"]",form).val();  
                    }else{
                      if( $("input[name="+name+"]+.number-format",form).length > 0 ) {
                        $("input[name="+name+"]").autoNumeric();
                        var vl = $("input[name="+name+"]").autoNumeric("get");
                        //var vl = $("input[name="+name+"]",form).val();
                      }else{
                        var vl = $("input[name="+name+"]",form).val();
                      }
                    }
                    if( equals == "1" ) {
                        if( content == vl ){
                          check = true;
                          return;
                        }
                    }else if( equals == "3"  ) {
                          content = Number(content);
                            vl = Number(vl);
                          if( content < vl ){
                            check = true;
                            return;
                          }
                      }else if( equals == "4"  ) {
                        content = Number(content);
                            vl = Number(vl);
                        if( content <= vl ){
                            check = true;
                            return;
                          }
                      }else if( equals == "5"  ) {
                        content = Number(content);
                            vl = Number(vl);
                        if( content > vl ){
                            check = true;
                            return;
                          }
                      }else if( equals == "6"  ) {
                        content = Number(content);
                            vl = Number(vl);
                        if( content >= vl ){
                            check = true;
                            return;
                          }
                      }
                    else{
                        if( content != vl ){
                          check = true;
                          return;
                        }
                    }
              })
            } else {
                var check = true;
                $.each( condition, function( key, value ) {  
                    var name = value.name;
                    var equals = value.equals;
                    var content = value.value;
                    //var vl = $("input[name="+name+"]").val();
                     var type = $("input[name="+name+"]",form).attr("type");
                    if( type === undefined ) {
                      var type = $("input[name='"+name+"[]']",form).attr("type");
                    }
                    if( type =="checkbox" ){
                      var checkbox = false;
                      var checkbox_false = false;
                      $("input[name='"+name+"[]']:checked, input[name='"+name+"']:checked",form).each(function () {
                           var vl = $(this).val();
                           console.log(equals);
                           if( equals == "1" ) {
                              if( content == vl ){
                                checkbox = true;
                                console.log(111111);
                                return;
                              }
                          }else if( equals == "3"  ) {
                            content = Number(content);
                            vl = Number(vl);
                              if( content < vl ){
                                checkbox = true;
                                return;
                              }
                          }else if( equals == "4"  ) {
                            content = Number(content);
                            vl = Number(vl);
                            if( content <= vl ){
                                checkbox = true;
                                return;
                              }
                          }else if( equals == "5"  ) {
                            content = Number(content);
                            vl = Number(vl);
                            if( content > vl ){
                                checkbox = true;
                                return;
                              }
                          }else if( equals == "6"  ) {
                            content = Number(content);
                            vl = Number(vl);
                            if( content >= vl ){
                                checkbox = true;
                                return;
                              }
                          }else{
                              if( content == vl ){
                                  checkbox_false = true;
                              }
                          }
                      });
                    }else if( type == "radio"){
                      var vl = $("input[name='"+name+"']:checked",form).val();
                    }else if( type === undefined ){
                      var vl = $("select[name="+name+"]",form).val();  
                    }else{
                      if( $("input[name="+name+"]+.number-format",form).length > 0 ) {
                        $("input[name="+name+"]").autoNumeric();
                        var vl = $("input[name="+name+"]").autoNumeric("get");
                      }else{
                        var vl = $("input[name="+name+"]",form).val();
                      }
                    }
                    if( equals == "1" ) {
                        if( type == "checkbox") {
                              if( checkbox == false) {
                                  check =false;
                                  return;
                                }
                          }else{
                            if( content == vl ){    
                              }else{
                                check =false;
                                  return;
                              }
                          }
                    }else if( equals == "3"  ) {
                         if( type == "checkbox") {
                              if( checkbox == false) {
                                  check =false;
                                  return;
                                }
                          }else{
                            content = Number(content);
                            vl = Number(vl);
                            if( content < vl ){    
                              }else{
                                check =false;
                                  return;
                              }
                          }
                      }else if( equals == "4"  ) {
                        if( type == "checkbox") {
                              if( checkbox == false) {
                                  check =false;
                                  return;
                                }
                          }else{
                            content = Number(content);
                            vl = Number(vl);
                            if( content <= vl ){    
                              }else{
                                check =false;
                                  return;
                              }
                          }
                      }else if( equals == "5"  ) {
                        if( type == "checkbox") {
                              if( checkbox == false) {
                                  check =false;
                                  return;
                                }
                          }else{
                            content = Number(content);
                            vl = Number(vl);
                            if( content > vl ){    
                              }else{
                                check =false;
                                  return;
                              }
                          }
                      }else if( equals == "6"  ) {
                        if( type == "checkbox") {
                              if( checkbox == false) {
                                  check =false;
                                  return;
                                }
                          }else{
                            content = Number(content);
                            vl = Number(vl);
                            if( content >= vl ){   
                              }else{
                                check =false;
                                  return;
                              }
                          }
                      }else{
                        if( type == "checkbox") {
                              if( checkbox_false == true) {
                                  check =false;
                                  return;
                                }
                          }else{
                             if( content != vl ){
                              }else{
                                check =false;
                                  return;
                        }
                          }
                    }
                })
            }
            return check;
          }
    })
})(jQuery);