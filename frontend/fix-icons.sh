#!/bin/bash

# Fix Emergency Contacts
sed -i '' 's/from '\''lucide-react'\''/from '\''react-icons\/hi'\''/' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/Plus, Trash2, Mail, Phone, User, CheckCircle, Clock/HiPlus, HiTrash, HiMail, HiPhone, HiUser, HiCheckCircle, HiClock/' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/Plus/HiPlus/g' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/Trash2/HiTrash/g' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/Mail/HiMail/g' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/Phone/HiPhone/g' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/User/HiUser/g' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/CheckCircle/HiCheckCircle/g' src/components/contacts/EmergencyContacts.tsx
sed -i '' 's/Clock/HiClock/g' src/components/contacts/EmergencyContacts.tsx

# Fix Will Editor
sed -i '' 's/from '\''lucide-react'\''/from '\''react-icons\/hi'\''/' src/components/will/WillEditor.tsx
sed -i '' 's/Save, Trash2, Lock/HiSave, HiTrash, HiLockClosed/' src/components/will/WillEditor.tsx
sed -i '' 's/Save/HiSave/g' src/components/will/WillEditor.tsx
sed -i '' 's/Trash2/HiTrash/g' src/components/will/WillEditor.tsx
sed -i '' 's/Lock/HiLockClosed/g' src/components/will/WillEditor.tsx

# Fix Will List
sed -i '' 's/from '\''lucide-react'\''/from '\''react-icons\/hi'\''/' src/components/will/WillList.tsx
sed -i '' 's/FileText, Eye, Edit, Trash2, Plus, Calendar/HiDocumentText, HiEye, HiPencil, HiTrash, HiPlus, HiCalendar/' src/components/will/WillList.tsx
sed -i '' 's/FileText/HiDocumentText/g' src/components/will/WillList.tsx
sed -i '' 's/Eye/HiEye/g' src/components/will/WillList.tsx
sed -i '' 's/Edit/HiPencil/g' src/components/will/WillList.tsx
sed -i '' 's/Trash2/HiTrash/g' src/components/will/WillList.tsx
sed -i '' 's/Plus/HiPlus/g' src/components/will/WillList.tsx
sed -i '' 's/Calendar/HiCalendar/g' src/components/will/WillList.tsx

echo "Basic components fixed"
