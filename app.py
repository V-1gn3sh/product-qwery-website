from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# Our "database" of useless products
products = {
    1: {
        "id": 1,
        "name": "Invisible Shoes",
        "price": 999,
        "image": "https://tse1.explicit.bing.net/th/id/OIP.0cKxmaEl3wmzQg4xvKRE_wHaJl?cb=thfvnext&w=791&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
        "description": "These shoes are so invisible, you'll forget you're wearing them! Comes with a certificate of authenticity for the invisibility.",
        "emi_option": "No EMI available for invisible goods."
    },
    2: {
        "id": 2,
        "name": "Broken Laptop",
        "price": 1999,
        "image": "https://via.placeholder.com/300x200?text=Broken+Laptop",
        "description": "A top-of-the-line broken laptop, perfect for modern art installations or as a very expensive paperweight.",
        "emi_option": "Easy EMI starting at ₹99/month."
    },
    3: {
        "id": 3,
        "name": "Half-eaten Sandwich",
        "price": 5,
        "image": "https://via.placeholder.com/300x200?text=Half-eaten+Sandwich",
        "description": "An artisanal, half-eaten sandwich. The other half is a mystery, and that's the real value. Non-refundable.",
        "emi_option": "Not available."
    }
}

@app.route('/')
def index():
    return render_template('index.html', products=products)

@app.route('/product/<int:product_id>')
def product_page(product_id):
    product = products.get(product_id)
    if not product:
        return "Product not found!", 404
    return render_template('product.html', product=product)

@app.route('/buy')
def buy_page():
    return render_template('buynow.html')

@app.route('/emi')
def emi_page():
    return render_template('emi.html')

@app.route('/search', methods=['GET'])
def search():
    query = request.args.get('query')
    if query:
        return f"Searching for '{query}'... Still useless, no results found!", 200
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True)