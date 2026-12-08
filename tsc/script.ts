interface Contact {
  id: number;
  name: string;
  phone: string;
  email: string;
}

class PhoneDirectory {
  private contacts: Contact[] = [];

  private contactList: HTMLUListElement;
  private nameInput: HTMLInputElement;
  private phoneInput: HTMLInputElement;
  private emailInput: HTMLInputElement;
  private addButton: HTMLButtonElement;
  private searchInput: HTMLInputElement;
  private contactCount: HTMLElement;
  private nextId: number = 1;
  //private upd: number | null = null;
  private updateButton: HTMLButtonElement;
  private cancleButton: HTMLButtonElement;

  constructor() {
    this.contactList = document.getElementById(
      "contactList",
    ) as HTMLUListElement;
    this.nameInput = document.getElementById("nameInput") as HTMLInputElement;
    this.phoneInput = document.getElementById("phoneInput") as HTMLInputElement;
    this.emailInput = document.getElementById("emailInput") as HTMLInputElement;
    this.addButton = document.getElementById("addButton") as HTMLButtonElement;
    this.updateButton = document.getElementById(
      "updateButton",
    ) as HTMLButtonElement;
    this.cancleButton = document.getElementById(
      "updateButton",
    ) as HTMLButtonElement;

    this.searchInput = document.getElementById(
      "searchInput",
    ) as HTMLInputElement;
    this.contactCount = document.getElementById("contactCount") as HTMLElement;
  }

  //render contact list
  private renderContacts(): void {
    this.contactList.innerHTML = "";
    const searchQuery = this.searchInput.value;
    const searchFilter = this.contacts.filter((contact) =>
      contact.name.toLowerCase().includes(searchQuery),
    );
    searchFilter.forEach((contact) => {
      //create <li>
      const li: HTMLLIElement = document.createElement("li");
      //add className
      li.className =
        "flex justify-between items-center p-4 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 shadow-sm";
      // detail div
      const detail: HTMLDivElement = document.createElement("div");
      detail.innerHTML = `<i class="fa-solid fa-user text-indigo-500 mr-2"></i>
        <strong class="text-lg text-indigo-700">${contact.name}</strong><br />
              <span class="text-gray-600"><i class="fa-solid fa-phone text-indigo-800 mr-2"></i>${contact.phone}</span><br />
              <span class="text-gray-600"><i class="fa-solid fa-square-envelope text-indigo-500 mr-2"></i>${contact.email}</span>`;
      // create button group as div element
      const btnGroup: HTMLDivElement = document.createElement("div");
      btnGroup.className = "flex gap-2";

      const editButton: HTMLButtonElement = document.createElement("button");
      editButton.innerHTML = `<i class="fa-solid fa-pencil fa-icon"></i>
                Edit`;
      editButton.className =
        "bg-yellow-500 text-white px-3 py-1 hover:bg-yellow-600 flex justify-center items-center gap-1 rounded cursor-pointer";
      editButton.addEventListener("click", () => this.editContact(contact.id));
      const deleteButton: HTMLButtonElement = document.createElement("button");
      deleteButton.innerHTML = ` <i class="fa-solid fa-trash fa-icon"></i>
                Delete`;
      deleteButton.className =
        "bg-red-500 text-white px-3 py-1 hover:bg-red-600 flex justify-center items-center gap-1 rounded cursor-pointer";
      deleteButton.addEventListener("click", () =>
        this.deleteContact(contact.id),
      );
      btnGroup.append(editButton, deleteButton);
      // add div and btnGroup (div) to li
      li.append(detail, btnGroup);
      //add li to contactList
      this.contactList.append(li);
      // this.contactCount = this.contacts.length;
    });
    //convert searchFilter.length toString because contactCount is string
    this.contactCount.innerText = searchFilter.length.toString();
  }
  //add contact
  private addContact(): void {
    const name: string = this.nameInput.value.trim();
    const phone: string = this.phoneInput.value.trim();
    const email: string = this.emailInput.value.trim();
    if (!name || !phone || !email) {
      alert("Please fill all fields!");
      return;
    }
    const contactObj: Contact = {
      id: this.nextId++,
      name,
      phone,
      email,
    };
    this.contacts.push(contactObj);
    this.renderContacts();
    this.nameInput.value = "";
    this.phoneInput.value = "";
    this.emailInput.value = "";
  }
  //edit contact
  private editContact(id: number): void {
    const contactPerson = this.contacts.filter((contact) => contact.id === id);
    this.nameInput.value = contactPerson[0].name;
    this.phoneInput.value = contactPerson[0].phone;
    this.emailInput.value = contactPerson[0].email;
    this.updateButton.classList.add("visible");
    this.cancleButton.classList.add("visible");
    this.addButton.classList.add("invisible");
    console.log(contactPerson);
  }
  //delete contact
  private deleteContact(id: number): void {
    this.contacts = this.contacts.filter((contact) => contact.id !== id);
    this.renderContacts();
  }
  //public setup add search event lists
  setupEventListeners(): void {
    this.addButton.addEventListener("click", () => this.addContact());
    this.searchInput.addEventListener("input", () => this.renderContacts());
    this.renderContacts();
  }
}
//intialize the app
const app = new PhoneDirectory();
// setup event listeners
app.setupEventListeners();
