import { Router } from "express";
import { createRecord, deleteRecord, getRecordById, getRecords, updateRecord } from "../data/store";
import { HttpError } from "../errors/httpError";
import { allowRoles } from "../middleware/authorize";
import { createRecordSchema, listRecordsQuerySchema, updateRecordSchema } from "../validators/schemas";

const router = Router();

router.get("/", allowRoles(["Viewer", "Analyst", "Admin"]), async (req, res, next) => {
  try {
    const query = listRecordsQuerySchema.parse(req.query);
    const records = await getRecords();

    let filtered = [...records];

    if (query.type) {
      filtered = filtered.filter((record) => record.type === query.type);
    }

    if (query.category) {
      filtered = filtered.filter((record) => record.category.toLowerCase() === query.category?.toLowerCase());
    }

    if (query.from) {
      filtered = filtered.filter((record) => record.date >= query.from!);
    }

    if (query.to) {
      filtered = filtered.filter((record) => record.date <= query.to!);
    }

    if (query.search) {
      const term = query.search.toLowerCase();
      filtered = filtered.filter(
        (record) =>
          record.notes?.toLowerCase().includes(term) ||
          record.category.toLowerCase().includes(term)
      );
    }

    filtered.sort((a, b) => +new Date(b.date) - +new Date(a.date));

    const total = filtered.length;
    const start = (query.page - 1) * query.limit;
    const paginated = filtered.slice(start, start + query.limit);

    res.json({
      data: paginated,
      meta: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(total / query.limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", allowRoles(["Viewer", "Analyst", "Admin"]), async (req, res, next) => {
  try {
    const record = await getRecordById(req.params.id);
    if (!record) {
      throw new HttpError(404, "Record not found");
    }

    res.json({ data: record });
  } catch (error) {
    next(error);
  }
});

router.post("/", allowRoles(["Admin"]), async (req, res, next) => {
  try {
    const payload = createRecordSchema.parse(req.body);
    const record = await createRecord({
      ...payload,
      createdBy: req.currentUser!.id,
    });

    res.status(201).json({ data: record });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", allowRoles(["Admin"]), async (req, res, next) => {
  try {
    const payload = updateRecordSchema.parse(req.body);
    const updated = await updateRecord(req.params.id, payload);

    if (!updated) {
      throw new HttpError(404, "Record not found");
    }

    res.json({ data: updated });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", allowRoles(["Admin"]), async (req, res, next) => {
  try {
    const removed = await deleteRecord(req.params.id);

    if (!removed) {
      throw new HttpError(404, "Record not found");
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
