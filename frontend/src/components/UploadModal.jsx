import { useState } from 'react';
import { Modal, ModalDialog, DialogTitle, DialogContent, DialogActions, Button, FormControl, FormLabel, Input, Select, Option, Textarea } from '@mui/joy';

function UploadModal({ open, onClose, onSubmit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Certificate');
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    onSubmit?.({ title, category, file, notes });
    setTitle('');
    setCategory('Certificate');
    setFile(null);
    setNotes('');
    onClose?.();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <ModalDialog>
        <DialogTitle>Upload Document</DialogTitle>
        <DialogContent>
          <FormControl sx={{ mb: 1.5 }}>
            <FormLabel>Title</FormLabel>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Coursera Machine Learning" />
          </FormControl>
          <FormControl sx={{ mb: 1.5 }}>
            <FormLabel>Category</FormLabel>
            <Select value={category} onChange={(_, v) => setCategory(v)}>
              <Option value="Certificate">Certificate</Option>
              <Option value="Research Paper">Research Paper</Option>
              <Option value="Hackathon">Hackathon</Option>
              <Option value="Internship">Internship</Option>
              <Option value="Project">Project</Option>
            </Select>
          </FormControl>
          <FormControl sx={{ mb: 1.5 }}>
            <FormLabel>File</FormLabel>
            <Input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </FormControl>
          <FormControl>
            <FormLabel>Notes</FormLabel>
            <Textarea minRows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional notes or links" />
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button variant="plain" color="neutral" onClick={onClose}>Cancel</Button>
          <Button variant="solid" onClick={handleSubmit}>Submit</Button>
        </DialogActions>
      </ModalDialog>
    </Modal>
  );
}

export default UploadModal;

