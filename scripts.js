let phoneList = []




let choice;
do {
    choice = +prompt(
        "===QUAN LY DANH BA===\n"+
        "1. Thêm đối tượng Contact vào danh sách liên hệ.\n"+
        "2. Hiển thị danh sách danh bạ..\n"+
        "3. Tìm kiếm thông tin Contact theo số điện thoại.\n"+
        "4. Cập nhật thông tin Contact(name, email, phone) theo id.\n"+
        "5. Xóa một đối tượng Contact  khỏi danh sách danh bạ theo id.\n"+
        "6.Thoát.\n"+
        "======================\n"+
        "Vui lòng nhập lựa chọn: ")
    switch (choice) {
        case 1:{
            // Thêm đối tượng Contact vào danh sách liên hệ.
           let enterId = +prompt("Nhập vào id của bạn ")
           

        let isDuplicase = phoneList.some((phoneLists) => phoneLists.id === enterId  )
        if (isDuplicase) {
            alert("id bạn nhập bị trùng")
            break;
        }
           let enterName = prompt("Nhập vào tên của bạn")
           let enterEmail = prompt("Hãy nhập địa chỉ email của bạn")
           let enterPhone = prompt("Nhập vào số điện thoại của bạn")
        let contacts = {
            id: enterId,
            name: enterName,
            email:enterEmail,
            phone:enterPhone,
        }
        phoneList.push(contacts)
            break;
        }
        case 2:{
            if (phoneList.length === 0) {
                alert("Không có danh sách phonelist")
            }else{
                phoneList.forEach((phoneLists)=>{
                console.log(`
                    ===Phone List===
                    ID: ${phoneLists.id}
                    Name: ${phoneLists.name}
                    Email: ${phoneLists.email}
                    Phone: ${phoneLists.phone}
                    ================`);

            })
            }
            break;
        }
        case 3:{
             if (phoneList.length === 0) {
                alert("Không có danh sách phonelist")
            }else{
               let checkPhoneUser = prompt("Nhập số điện thoại cần hiển thị thông tin")
                let result = phoneList.find((phoneLists)=> phoneLists.phone === checkPhoneUser)

                if (result) {
                     console.log(`
                        ===>Phone List After Find<===
                        ID: ${result.id}
                        Name: ${result.name}
                        Email: ${result.email}
                        Phone: ${result.phone}
                        ================`);

                    
                } else {
                    alert("Không tìm thấy số điện thoại muốn xem")
                }
            }

            break;
        }
        case 4:{
            if (phoneList.length === 0) {
                alert("Không có danh sách phonelist")
            }else{
            let checkId = +prompt("Nhập vào ID contact muốn cập nhật")
            let result = phoneList.find((phoneLists) => phoneLists.id === checkId)
                if (result) {
                    let enterNewName = prompt("Nhập tên muốn cập nhật")
                    let enterNewEmail = prompt("Nhập địa chỉ email mới")
                    let enterNewPhone = prompt("Nhập số điên thoại mới")
                    result.name = enterNewName
                    result.email = enterNewEmail
                    result.phone = enterNewPhone
                }else{
                    alert("Không tìm thấy id sinh viên")
                }
             }
             phoneList.forEach((phoneLists)=>{
                console.log(`
                    ===>Phone List New<===
                    ID: ${phoneLists.id}
                    Name: ${phoneLists.name}
                    Email: ${phoneLists.email}
                    Phone: ${phoneLists.phone}
                    ================`);

            })
            break;
        }
        case 5:{
             if (phoneList.length === 0) {
                alert("Không có danh sách phonelist")
            }else{
            let checkId = +prompt("Nhập vào ID contact muốn xóa")
            let result = phoneList.findIndex((phoneLists) => phoneLists.id === checkId)
                if (result === -1) {
                    alert("Không tìm thấy id sinh viên")
                    
                }else{
                    phoneList.splice(result, 1)
                    alert("Đã xóa thành công!!")
                }
             }
             phoneList.forEach((phoneLists)=>{
                console.log(`
                    ===>Phone List New<===
                    ID: ${phoneLists.id}
                    Name: ${phoneLists.name}
                    Email: ${phoneLists.email}
                    Phone: ${phoneLists.phone}
                    ================`);

            })
            break;
        }
        case 6:{
            alert("Cảm ơn bạn đã sử dụng tính năng <3")
            break;
        }
            
        default:
            alert("Lựa chọn không hợp lệ!! Vui lòng chọn lại từ ( 1- 6 )!")
            break;
    }
} while (choice !== 6);
     
