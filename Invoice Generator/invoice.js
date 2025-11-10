function Invoice() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Get form values
        let Name = document.getElementById("name").value;
        let Surname = document.getElementById("surname").value;
        let Mobile = document.getElementById("mobile").value;
        let Address = document.getElementById("address").value;
        let Date = document.getElementById("date").value;
        let ProductName = document.getElementById("productName").value;
        let ProductType = document.getElementById("productType").value;
        let ProductQuantity = document.getElementById("productquantity").value;
        let ProductPrice = document.getElementById("productPrice").value;
        let SGST = document.getElementById("sgst").value;
        let CGST = document.getElementById("cgst").value;

        // Calculate totals
        let subtotal = ProductQuantity * ProductPrice;
        let sgstAmount = (subtotal * SGST) / 100;
        let cgstAmount = (subtotal * CGST) / 100;
        let total = subtotal + sgstAmount + cgstAmount;

        // Add content to PDF
        doc.setFontSize(16);
        doc.text("Invoice", 90, 10);


        doc.setFontSize(12);
        doc.text(Name: ${Name} ${Surname}, 10, 30);
        doc.text(Mobile: ${Mobile}, 10, 40);
        doc.text(Address: ${Address}, 10, 50);
        doc.text(Date: ${Date}, 10, 60);

        doc.text("Product Details:", 10, 80);
        doc.text(Product Name: ${ProductName}, 10, 90);
        doc.text(Product Type: ${ProductType}, 10, 100);
        doc.text(Quantity: ${ProductQuantity}, 10, 110);
        doc.text(Price per Unit: ₹${ProductPrice}, 10, 120);

        doc.text(Subtotal: ₹${subtotal}, 10, 140);
        doc.text(SGST (${SGST}%): ₹${sgstAmount}, 10, 150);
        doc.text(CGST (${CGST}%): ₹${cgstAmount}, 10, 160);
        doc.text(Total: ₹${total}, 10, 170);
        

        // Save PDF
        doc.save("invoice.pdf");
}